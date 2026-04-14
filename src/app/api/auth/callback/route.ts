import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Utility function for email validation
const isUniversityEmail = (email: string) => {
  const universityDomains = [
    "uic.edu",
    // Add more university domains here
  ];

  const eduRegex = /@[a-z0-9.-]+\.(edu|ac\.[a-z]{2}|edu\.[a-z]{2})$/i;

  return (
    universityDomains.some((domain) => email.endsWith(domain)) ||
    eduRegex.test(email)
  );
};

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  // if "next" is in param, use it as the redirect URL
  const next = searchParams.get("next") ?? "/dashboard";
  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const { email } = data.user.user_metadata;
      const token = data.session.access_token;
      const forwardedHost = request.headers.get("x-forwarded-host"); // original origin before load balancer
      const isLocalEnv = process.env.NODE_ENV === "development";
      if (isUniversityEmail(email)) {
        try {
          const response = await fetch(
            `${process.env.BACKEND_API_URL}/api/auth/social`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
            }
          );
          //   const data = await response.json();

          if (!response.ok) {
            await supabase.auth.signOut();
            return NextResponse.redirect(
              `${origin}/sign-in?error=university_email_required`
            );
          }
        } catch (error) {
          await supabase.auth.signOut();
          console.error("Signup error:", error);
          //TODO: Add proper message.
          return NextResponse.redirect(
            `${origin}/sign-in?error=university_email_required`
          );
        }
      } else {
        //Clear the Supabase session
        await supabase.auth.signOut();
        //Redirect to the Signup page and display an error message
        return NextResponse.redirect(
          `${origin}/sign-in?error=university_email_required`
        );
      }
      if (isLocalEnv) {
        // we can be sure that there is no load balancer in between, so no need to watch for X-Forwarded-Host
        return NextResponse.redirect(`${origin}${next}`);
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`);
      } else {
        return NextResponse.redirect(`${origin}${next}`);
      }
    }
  }
  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`);
}
