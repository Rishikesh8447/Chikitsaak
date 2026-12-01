import { SITE_URL } from "../lib/seo.js";

const PRIVATE_AND_NON_PUBLIC_PATHS = [
  "/admin",
  "/doctor",
  "/doctors",
  "/onboarding",
  "/appointments",
  "/medical-records",
  "/video-call",
  "/laboratory",
  "/pharmacy",
  "/contact-support",
  "/sign-in",
  "/sign-up",
  "/api",
  "/monitoring",
  "/offline.html",
];

const SEARCH_AND_DISCOVERY_CRAWLERS = [
  "*",
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "PerplexityBot",
  "Applebot",
];

const AI_TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "CCBot",
];

export default function robots() {
  return {
    rules: [
      ...SEARCH_AND_DISCOVERY_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: PRIVATE_AND_NON_PUBLIC_PATHS,
      })),
      ...AI_TRAINING_CRAWLERS.map((userAgent) => ({
        userAgent,
        disallow: "/",
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
