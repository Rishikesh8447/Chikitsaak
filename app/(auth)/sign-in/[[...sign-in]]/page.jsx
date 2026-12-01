import { Show, SignIn } from "@clerk/nextjs";
import { PRIVATE_NOINDEX_ROBOTS } from "@/lib/seo";

export const metadata = {
  title: "Sign In",
  description: "Sign in to access your Chikitsaak consultations, lab tests, and health records.",
  robots: PRIVATE_NOINDEX_ROBOTS,
};

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Show when="signed-out">
        <SignIn />
      </Show>
    </div>
  );
}
