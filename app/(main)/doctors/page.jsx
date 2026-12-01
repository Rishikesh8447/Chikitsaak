import { searchDoctors } from "@/actions/doctors-listing";
import { DoctorsDirectoryView } from "@/components/doctors-directory-view";
import { PRIVATE_NOINDEX_ROBOTS } from "@/lib/seo";

export const revalidate = 60;

export const metadata = {
  title: "Find Certified Physicians & Specialists",
  description: "Browse verified clinicians across medical specialties. Book dedicated 20-minute video or clinic consultations.",
  robots: PRIVATE_NOINDEX_ROBOTS,
};

export default async function DoctorsPage() {
  const { doctors } = await searchDoctors();

  return <DoctorsDirectoryView initialDoctors={doctors} />;
}
