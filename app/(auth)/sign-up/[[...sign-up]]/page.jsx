import { Show, SignUp } from "@clerk/nextjs";
import { PRIVATE_NOINDEX_ROBOTS } from "@/lib/seo";

export const metadata = {
  title: "Create Account",
  description: "Create a Chikitsaak account to connect with verified doctors and manage your health journey.",
  robots: PRIVATE_NOINDEX_ROBOTS,
};

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Show when="signed-out">
        <SignUp />
      </Show>
    </div>
  );
}
