import { Stethoscope } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PRIVATE_NOINDEX_ROBOTS } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { specialty } = await params;
  let specialtyName = "Specialty";
  if (typeof specialty === "string" && specialty.trim()) {
    try {
      specialtyName = decodeURIComponent(specialty).replaceAll("%20", " ").trim();
    } catch {
      specialtyName = specialty.replaceAll("%20", " ").trim();
    }
  }

  return {
    title: `${specialtyName} Doctors`,
    description: `Browse verified ${specialtyName} specialists on Chikitsaak and book 20-minute video or clinic consultations.`,
    robots: PRIVATE_NOINDEX_ROBOTS,
  };
}

export default async function DoctorDashboardLayout({ children }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader icon={<Stethoscope />} title="Find a doctor" />

      {children}
    </div>
  );
}
