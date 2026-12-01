export const SITE_URL = "https://www.chikitsaak.in";
export const SITE_NAME = "Chikitsaak";
export const DEFAULT_TITLE = "Chikitsaak — Online Doctor Consultations, Lab Diagnostics & Healthcare";
export const DEFAULT_DESCRIPTION =
  "Chikitsaak connects patients with verified doctors for video and clinic consultations, diagnostic laboratory tests, digital prescriptions, and organized medical records.";

export const PRIVATE_NOINDEX_ROBOTS = {
  index: false,
  follow: false,
};

export const PUBLIC_FAQ_ITEMS = [
  {
    question: "What is Chikitsaak?",
    answer:
      "Chikitsaak (chikitsaak.in) is a digital healthcare and telemedicine platform that brings together verified doctor consultations, diagnostic laboratory tests, digital prescriptions, pharmacy dispensing requests, and organized medical records in one place.",
  },
  {
    question: "How do doctor consultations work on Chikitsaak?",
    answer:
      "Patients can browse verified doctors across clinical specialties, book 20-minute video or in-clinic consultation slots with transparent fees, and receive structured digital prescriptions and follow-up recommendations.",
  },
  {
    question: "Can I book diagnostic lab tests and manage prescriptions on Chikitsaak?",
    answer:
      "Yes. Chikitsaak lets patients order diagnostic tests from verified partner laboratories, review uploaded laboratory results online, and check medication availability across verified partner pharmacies.",
  },
  {
    question: "Are patient medical records and prescriptions kept private on Chikitsaak?",
    answer:
      "Yes. Patient dashboards, medical dossiers, video consultation rooms, laboratory orders, and prescriptions are protected behind role-based authentication and strict access controls, and are excluded from search engine indexing.",
  },
];

export function buildPublicStructuredData() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: "Chikitsaak — Care, Connected",
      url: SITE_URL,
      logo: `${SITE_URL}/chikitsaak-full-logo.png`,
      description: DEFAULT_DESCRIPTION,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "Chikitsaak — Care, Connected",
      description: DEFAULT_DESCRIPTION,
      inLanguage: ["en", "hi"],
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: PUBLIC_FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];
}
