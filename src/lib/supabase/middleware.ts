import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  console.log("🔒 Middleware - Start", {
    path: request.nextUrl.pathname,
    cookies: request.cookies.getAll().map((c) => c.name),
  });

  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const { data, error } = await supabase.auth.getUser();
  const user = data?.user;
  const path = request.nextUrl.pathname;

  console.log("👤 Auth Status:", {
    hasUser: !!user,
    userId: user?.id,
    userRole: user?.user_metadata?.role,
    error: error?.message,
  });

  // Define public routes
  const publicRoutes = [
    "/sign-up",
    "/sign-in",
    "/confirm",
    "/api/auth/signin",
    "/api/auth/signout",
    "/api/auth/signup",
    "/api/auth/callback",
    "/",
  ];

  // Log route checking
  console.log("🛣️ Route Check:", {
    path,
    isPublic: publicRoutes.includes(path),
    userExists: !!user,
  });

  // Handle public routes
  if (publicRoutes.includes(path)) {
    if (user) {
      return NextResponse.redirect(new URL(`/dashboard`, request.url));
    }
    return supabaseResponse;
  }

  // If no user, redirect to appropriate login
  if (!user) {
    const signInPath = "/sign-in";
    console.log("🚫 Unauthenticated access - redirecting:", {
      to: signInPath,
    });
    return NextResponse.redirect(new URL(signInPath, request.url));
  }

  // Create new response with cookies
  const myNewResponse = NextResponse.next({ request });
  const cookies = supabaseResponse.cookies.getAll();
  cookies.forEach((cookie) => {
    myNewResponse.cookies.set(cookie.name, cookie.value);
  });

  return myNewResponse;
}
