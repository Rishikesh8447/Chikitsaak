import { PRIVATE_NOINDEX_ROBOTS } from "@/lib/seo";

export const metadata = {
  title: "Doctor Verification",
  description: "Track your professional profile verification status.",
  robots: PRIVATE_NOINDEX_ROBOTS,
};

export default async function DoctorDashboardLayout({ children }) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-7 sm:px-6 sm:py-10">
      {children}
    </div>
  );
}
