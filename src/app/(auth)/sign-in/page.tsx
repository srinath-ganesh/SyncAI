/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { FaGoogle, FaMicrosoft } from "react-icons/fa";
import { Logo } from "@/components/brand/Logo";
import { ArrowRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

const SignInContent = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  useEffect(() => {
    const error = searchParams.get("error");
    if (error === "university_email_required") {
      toast.error("Please use your academic account associated with your university.");
    }
  }, [searchParams]);

  const validateEmail = (email: string) => {
    const schoolEmailRegex = /@[a-z0-9.-]+\.(edu|ac\.[a-z]{2}|edu\.[a-z]{2})$/i;
    return schoolEmailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setEmailError("Please use your school email address");
      return;
    }
    setEmailError("");
    try {
      setIsLoading(true);

      const response = await fetch("/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        setIsLoading(false);
        router.push("/dashboard");
      } else {
        setIsLoading(false);
        setEmailError("Signin failed. Please check your credentials.");
      }
    } catch (error: any) {
      setIsLoading(false);
      setEmailError(error.message);
    }
  };

  const handleOAuthSignIn = async (provider: "google" | "azure") => {
    setIsLoading(true);
    try {
      await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/auth/callback`,
          scopes: "email profile",
        },
      });
    } catch (error) {
      console.error(`${provider} OAuth error:`, error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* Mobile Logo */}
      <Logo className="md:hidden mb-12 justify-center" size={28} />

      <div className="text-center md:text-left mb-10">
        <h2 className="text-4xl font-bold tracking-tight text-foreground leading-tight mb-4">Welcome back.</h2>
        <p className="text-muted-foreground font-medium">
          Access the student intelligence layer with your academic account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="email"
            className="block text-[11px] font-bold tracking-widest text-muted-foreground uppercase mb-2 ml-1"
          >
            School Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError("");
            }}
            className={`w-full px-5 py-4 rounded-2xl bg-secondary/30 border ${
              emailError
                ? "border-destructive/50 ring-destructive/10"
                : "border-border/50 focus:border-primary/50 focus:ring-primary/10"
            } focus:outline-none focus:ring-4 transition-all font-medium`}
            placeholder="you@university.edu"
            required
          />
          {emailError && (
            <p className="mt-2 text-xs font-bold text-destructive ml-1">{emailError}</p>
          )}
        </div>

        <div>
          <div className="flex justify-between items-center mb-2 ml-1">
            <label
              htmlFor="password"
              className="block text-[11px] font-bold tracking-widest text-muted-foreground uppercase"
            >
              Password
            </label>
            <Link
              href="/auth/reset-password"
              className="text-[11px] font-bold tracking-widest text-primary hover:opacity-70 uppercase"
            >
              Forgot?
            </Link>
          </div>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-5 py-4 rounded-2xl bg-secondary/30 border border-border/50 focus:border-primary/50 focus:ring-primary/10 focus:outline-none focus:ring-4 transition-all font-medium"
            placeholder="••••••••"
            required
          />
        </div>

        <div className="flex items-center ml-1">
          <input
            id="remember-me"
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="h-4 w-4 text-primary focus:ring-primary border-border rounded transition-colors"
          />
          <label
            htmlFor="remember-me"
            className="ml-3 text-sm font-medium text-muted-foreground"
          >
            Keep me synced
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="group w-full bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs py-5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:translate-y-0"
        >
          {isLoading ? "Syncing..." : "Start Session"}
          {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
        </button>
      </form>

      <div className="my-10 flex items-center gap-4">
        <div className="flex-grow h-px bg-border/50"></div>
        <span className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">Or Connect via</span>
        <div className="flex-grow h-px bg-border/50"></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          className="flex justify-center items-center py-4 px-4 border border-border/50 rounded-2xl hover:bg-secondary/50 transition-all gap-3 bg-white shadow-sm"
          onClick={() => handleOAuthSignIn("google")}
        >
          <FaGoogle className="text-foreground/80" />
          <span className="text-xs font-bold uppercase tracking-wider">Google</span>
        </button>
        <button
          className="flex justify-center items-center py-4 px-4 border border-border/50 rounded-2xl hover:bg-secondary/50 transition-all gap-3 bg-white shadow-sm"
          onClick={() => handleOAuthSignIn("azure")}
        >
          <FaMicrosoft className="text-foreground/80" />
          <span className="text-xs font-bold uppercase tracking-wider">Microsoft</span>
        </button>
      </div>

      <p className="mt-10 text-center text-sm font-medium text-muted-foreground uppercase tracking-widest text-[10px]">
        Access provided by your University administrator
      </p>
    </div>
  );
};

const SignIn = () => (
  <Suspense>
    <SignInContent />
  </Suspense>
);

export default SignIn;
