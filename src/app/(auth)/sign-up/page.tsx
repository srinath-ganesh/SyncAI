"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { ShieldCheck } from "lucide-react";

const SignUp = () => {
  const router = useRouter();

  useEffect(() => {
    // Optional: Redirect to sign-in after a delay or immediately
    // For now, let's keep the message so they know why they can't sign up
  }, []);

  return (
    <div className="w-full">
      {/* Mobile Logo */}
      <Logo className="md:hidden mb-12 justify-center" size={28} />

      <div className="text-center md:text-left mb-10">
        <div className="flex items-center gap-3 mb-6 justify-center md:justify-start">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
            <ShieldCheck className="text-primary" size={28} />
          </div>
        </div>
        <h2 className="text-4xl font-bold tracking-tight text-foreground leading-tight mb-4">
          Institutional Access Only.
        </h2>
        <p className="text-muted-foreground font-medium text-lg max-w-md">
          SyncAI is currently available exclusively through university partnership programs. 
          Individual sign-ups are disabled as accounts are managed by campus administrators.
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-6 bg-secondary/30 rounded-2xl border border-border/50">
          <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-3">How to get started:</h3>
          <ul className="space-y-3">
            <li className="flex gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">01</span>
              <span>Your university will provision your unique SyncID.</span>
            </li>
            <li className="flex gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">02</span>
              <span>Check your school email for an activation invite.</span>
            </li>
            <li className="flex gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">03</span>
              <span>Log in using your existing institutional credentials.</span>
            </li>
          </ul>
        </div>

        <Link href="/sign-in" className="block">
          <button className="w-full bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs py-5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Return to Login
          </button>
        </Link>
      </div>

      <p className="mt-10 text-center text-[10px] font-bold tracking-widest text-muted-foreground uppercase">
        © 2026 SyncAI • Enterprise Education Division
      </p>
    </div>
  );
};

export default SignUp;
