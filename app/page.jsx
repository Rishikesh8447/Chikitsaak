import { checkUser } from "@/lib/checkUser";
import { getPatientDashboardSummary } from "@/actions/patient-dashboard";
import { PatientCareHub } from "@/components/patient-care-hub";
import { PublicLandingView } from "@/components/public-landing-view";
import { PublicStructuredData } from "@/components/structured-data";
import { PRIVATE_NOINDEX_ROBOTS, SITE_URL } from "@/lib/seo";

export async function generateMetadata() {
  const user = await checkUser();

  if (user?.role === "PATIENT") {
    return {
      title: "Patient Care Hub",
      robots: PRIVATE_NOINDEX_ROBOTS,
    };
  }

  return {
    alternates: {
      canonical: "/",
    },
    openGraph: {
      url: SITE_URL,
    },
  };
}

export default async function Home() {
  const user = await checkUser();

  // If user is an active patient, show their personalized Vessel-inspired Patient Care Hub
  if (user?.role === "PATIENT") {
    const dashboardData = await getPatientDashboardSummary();
    return (
      <main className="min-h-dvh">
        <PatientCareHub
          user={dashboardData.user || user}
          nextAppointment={dashboardData.nextAppointment}
          recentPrescriptions={dashboardData.recentPrescriptions}
          recentLabOrders={dashboardData.recentLabOrders}
        />
      </main>
    );
  }

  // Public/Guest Vessel Clinics-inspired healthcare experience
  return (
    <main className="min-h-dvh">
      <PublicStructuredData />
      <PublicLandingView />
    </main>
  );
}
