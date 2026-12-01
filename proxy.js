import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtectedRoute = createRouteMatcher([
  "/doctors(.*)",
  "/onboarding(.*)",
  "/doctor(.*)",
  "/admin(.*)",
  "/video-call(.*)",
  "/appointments(.*)",
  "/medical-records(.*)",
  "/laboratory(.*)",
  "/pharmacy/workspace(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();

  if (!userId && isProtectedRoute(req)) {
    const { redirectToSignIn } = await auth();
    return redirectToSignIn();
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // These Next.js metadata routes and public PWA assets must establish Clerk
    // request context because the root layout calls currentUser() via checkUser().
    // They remain public: only the existing protected-route matcher redirects.
    "/manifest.webmanifest",
    "/icons/:path*",
    "/favicon.ico",
    "/apple-icon.png",
    // Skip Next.js internals, crawl metadata endpoints (robots.txt, sitemap.xml),
    // and static files unless found in search params.
    "/((?!_next|robots\\.txt$|sitemap\\.xml$|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
