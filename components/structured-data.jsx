import { buildPublicStructuredData } from "@/lib/seo";

export function PublicStructuredData() {
  const schemas = buildPublicStructuredData();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}
