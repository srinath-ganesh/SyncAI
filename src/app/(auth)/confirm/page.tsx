"use client";

import { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { BrainCircuit } from "lucide-react";
import Link from "next/link";

export default function EmailConfirmation() {
  const [confirmationStatus, setConfirmationStatus] = useState<
    "loading" | "success" | "error"
  >("loading");

  useEffect(() => {
    // Check if the URL contains the expected parameters
    const hashParams = window.location.hash.substring(1).split("&");
    const params = hashParams.reduce((acc, curr) => {
      const [key, value] = curr.split("=");
      acc[key] = decodeURIComponent(value);
      return acc;
    }, {} as Record<string, string>);

    // Verify if access_token exists
    if (params.access_token) {
      setConfirmationStatus("success");
    } else {
      setConfirmationStatus("error");
    }
  }, []);

  return (
    <div className="flex min-h-screen">
      <div className="w-full flex items-center justify-center px-6 py-12 ">
        <div className="max-w-md w-full space-y-8">
          {/* Mobile Logo */}
          <div className="md:hidden flex justify-center mb-8">
            <BrainCircuit size={32} className="text-[#6366F1] mr-2" />
            <div className="text-2xl font-bold bg-gradient-to-r from-[#6366F1] to-[#A78BFA] text-transparent bg-clip-text">
              SyncAI
            </div>
          </div>

          {confirmationStatus === "loading" && (
            <div className="text-center">
              <div className="animate-pulse">
                <div className="mx-auto h-16 w-16 bg-gray-300 rounded-full mb-4"></div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Verifying Email
                </h2>
                <p className="text-gray-600">
                  Please wait while we verify your email address...
                </p>
              </div>
            </div>
          )}

          {confirmationStatus === "success" && (
            <div className="text-center">
              <CheckCircle className="mx-auto h-24 w-24 text-green-500 mb-6" />
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Email Verified
              </h2>
              <p className="text-gray-600 mb-6">
                Your email has been successfully verified. You can now log in to
                SyncAI.
              </p>
              <div className="flex justify-center">
                <Link
                  href="/sign-in"
                  className="bg-[#6366F1] text-white px-6 py-3 rounded-lg hover:bg-[#4F46E5] transition duration-300"
                >
                  Go to Login
                </Link>
              </div>
            </div>
          )}

          {confirmationStatus === "error" && (
            <div className="text-center">
              <div className="mx-auto h-24 w-24 text-red-500 mb-6 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="96"
                  height="96"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Verification Failed
              </h2>
              <p className="text-red-600 mb-6">
                We couldn&apos;t verify your email. Please try again or contact
                support.
              </p>
              <div className="flex flex-col space-y-4">
                <Link
                  href="/sign-in"
                  className="bg-[#6366F1] text-white px-6 py-3 rounded-lg hover:bg-[#4F46E5] transition duration-300"
                >
                  Back to Login
                </Link>
                <Link
                  href="/contact"
                  className="text-[#6366F1] hover:underline"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
