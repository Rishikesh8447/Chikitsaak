const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");
const { pathToFileURL } = require("node:url");

const root = join(__dirname, "..");

async function loadModule(relPath) {
  return import(pathToFileURL(join(root, relPath)).href);
}

test("robots.js allows search/discovery crawlers and disallows AI training crawlers", async () => {
  const { default: robots } = await loadModule("app/robots.js");
  const result = robots();

  assert.equal(result.sitemap, "https://www.chikitsaak.in/sitemap.xml");
  assert.equal(result.host, "https://www.chikitsaak.in");

  const byAgent = new Map(result.rules.map((rule) => [rule.userAgent, rule]));

  for (const searchAgent of ["*", "Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot", "Applebot"]) {
    const rule = byAgent.get(searchAgent);
    assert.ok(rule, `robots.js should configure ${searchAgent}`);
    assert.equal(rule.allow, "/");
    for (const blocked of ["/admin", "/doctor", "/doctors", "/onboarding", "/appointments", "/medical-records", "/video-call", "/laboratory", "/pharmacy", "/sign-in", "/sign-up", "/api", "/offline.html"]) {
      assert.ok(rule.disallow.includes(blocked), `robots.js should disallow ${blocked} for ${searchAgent}`);
    }
  }

  for (const trainingAgent of ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"]) {
    const rule = byAgent.get(trainingAgent);
    assert.ok(rule, `robots.js should explicitly disallow ${trainingAgent}`);
    assert.equal(rule.disallow, "/");
    assert.equal(rule.allow, undefined);
  }
});

test("sitemap.js includes only canonical public URLs on https://www.chikitsaak.in", async () => {
  const { default: sitemap } = await loadModule("app/sitemap.js");
  const entries = sitemap();

  assert.equal(entries.length, 1);
  assert.equal(entries[0].url, "https://www.chikitsaak.in/");
});

test("lib/seo.js generates accurate Organization, WebSite, and FAQPage structured data", async () => {
  const { SITE_URL, buildPublicStructuredData } = await loadModule("lib/seo.js");
  assert.equal(SITE_URL, "https://www.chikitsaak.in");

  const schemas = buildPublicStructuredData();
  const types = schemas.map((item) => item["@type"]);
  assert.deepEqual(types, ["Organization", "WebSite", "FAQPage"]);
  assert.equal(schemas[0].url, "https://www.chikitsaak.in");
  assert.equal(schemas[1].url, "https://www.chikitsaak.in");
  assert.ok(schemas[2].mainEntity.length >= 4);

  const serialized = JSON.stringify(schemas);
  assert.doesNotMatch(serialized, /NABL|board-certified|encrypted/i);
});

test("public landing view and dictionary avoid unsupported medical or accreditation claims", async () => {
  const [landingSource, { DICTIONARY }] = await Promise.all([
    readFile(join(root, "components/public-landing-view.jsx"), "utf8"),
    loadModule("lib/i18n/dictionary.js"),
  ]);

  assert.doesNotMatch(landingSource, /NABL|board-certified|Encrypted Health Records|Accredited Healthcare|accredited laboratory|certified by the laboratory/i);
  assert.match(landingSource, /Verified Partner Labs/);
  assert.match(landingSource, /Private Health Records/);

  const publicLandingCopy = JSON.stringify({
    en: DICTIONARY.en.landing,
    hi: DICTIONARY.hi.landing,
  });
  assert.doesNotMatch(publicLandingCopy, /NABL|board-certified|Encrypted Health Records|Accredited Healthcare|accredited laboratory|certified by the laboratory|मान्यता प्राप्त स्वास्थ्य सेवा|मान्यता प्राप्त लैब|लैब से प्रमाणित/);
});

test("proxy.js excludes robots.txt and sitemap.xml from Clerk while keeping protected routes authenticated", async () => {
  const proxy = await readFile(join(root, "proxy.js"), "utf8");

  assert.doesNotMatch(proxy, /"\/robots\.txt"/);
  assert.doesNotMatch(proxy, /"\/sitemap\.xml"/);
  assert.match(proxy, /robots\\\\\.txt\$\|sitemap\\\\\.xml\$/);
  assert.ok(proxy.includes('"/manifest.webmanifest"'));

  for (const protectedRoute of [
    '"/doctors(.*)"',
    '"/onboarding(.*)"',
    '"/doctor(.*)"',
    '"/admin(.*)"',
    '"/video-call(.*)"',
    '"/appointments(.*)"',
    '"/medical-records(.*)"',
    '"/laboratory(.*)"',
    '"/pharmacy/workspace(.*)"',
  ]) {
    assert.ok(proxy.includes(protectedRoute), `protected route must remain authenticated: ${protectedRoute}`);
  }
});

test("next.config.mjs applies X-Robots-Tag noindex headers to private and auth paths", async () => {
  const configSource = await readFile(join(root, "next.config.mjs"), "utf8");
  assert.match(configSource, /X-Robots-Tag/);
  assert.match(configSource, /noindex, nofollow, noarchive/);

  for (const pathPattern of [
    '"/admin/:path*"',
    '"/doctor/:path*"',
    '"/doctors/:path*"',
    '"/appointments/:path*"',
    '"/medical-records/:path*"',
    '"/laboratory/:path*"',
    '"/pharmacy/:path*"',
    '"/sign-in/:path*"',
    '"/sign-up/:path*"',
    '"/offline.html"',
  ]) {
    assert.ok(configSource.includes(pathPattern), `next.config.mjs should set noindex header for ${pathPattern}`);
  }
});

test("canonical is scoped to public homepage and authenticated dashboard is noindexed", async () => {
  const [layoutSource, pageSource] = await Promise.all([
    readFile(join(root, "app/layout.js"), "utf8"),
    readFile(join(root, "app/page.jsx"), "utf8"),
  ]);

  assert.match(layoutSource, /metadataBase:\s*new URL\(SITE_URL\)/);
  assert.doesNotMatch(layoutSource, /canonical:\s*"\/"/);
  assert.match(layoutSource, /openGraph:/);
  assert.match(layoutSource, /twitter:/);
  assert.match(layoutSource, /robots:/);

  assert.match(pageSource, /export async function generateMetadata\(\)/);
  assert.match(pageSource, /user\?\.role === "PATIENT"[\s\S]*?robots:\s*PRIVATE_NOINDEX_ROBOTS/);
  assert.match(pageSource, /canonical:\s*"\/"/);
});

test("homepage meta description length is 150-160 characters and header logo has non-empty alt", async () => {
  const [{ DEFAULT_DESCRIPTION }, headerSource] = await Promise.all([
    loadModule("lib/seo.js"),
    readFile(join(root, "components/header.jsx"), "utf8"),
  ]);

  assert.ok(
    DEFAULT_DESCRIPTION.length >= 150 && DEFAULT_DESCRIPTION.length <= 160,
    `Expected DEFAULT_DESCRIPTION length 150-160, got ${DEFAULT_DESCRIPTION.length}`
  );
  assert.match(headerSource, /src="\/chikitsaak-full-logo\.png"\s+alt="Chikitsaak"/);
});
