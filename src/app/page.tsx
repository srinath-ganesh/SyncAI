"use client";
import React, { useState } from "react";
import {
  BrainCircuit,
  ArrowRight,
  CheckCircle,
  Clock,
  Bell,
} from "lucide-react";
import { FaLaptop, FaApple, FaAndroid } from "react-icons/fa";
import Head from "next/head";

export default function WaitlistPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [, setError] = useState<null | string>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    try {
      const resp = await fetch("api/join", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (resp.ok) {
        console.log("Successfully Signed up");
        setSubmitted(true);
      } else {
        console.log("Failed to sign up");
        setError("Something went wrong");
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-[#F9FAFB] via-white to-[#A78BFA]/20 flex flex-col ">
      <Head>
        <title>Join SyncAI Waitlist - Your AI Study Companion</title>
        <meta
          name="description"
          content="Join the waitlist for SyncAI - The intelligent study companion that helps you manage your academic workload and maintain wellness"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Simplified Nav */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <div className="flex items-center">
            <BrainCircuit size={28} className="text-[#6366F1] mr-2" />
            <div className="text-xl font-bold bg-gradient-to-r from-[#6366F1] to-[#A78BFA] text-transparent bg-clip-text">
              SyncAI
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1 relative overflow-scroll">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -z-10 w-[900px] h-[600px] bg-gradient-to-r from-[#6366F1]/20 via-[#A78BFA]/15 to-[#C4B5FD]/10 blur-3xl rounded-full opacity-60" />
        <div className="absolute bottom-0 right-0 -z-10 w-[600px] h-[600px] bg-gradient-to-l from-[#6366F1]/20 via-[#A78BFA]/15 to-transparent blur-3xl rounded-full opacity-50" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-full">
          <div className="flex flex-col lg:flex-row items-center h-full">
            {/* Left Column: Main content */}
            <div className="w-full lg:w-1/2 max-w-xl">
              {/* App Label */}
              <div className="flex items-center gap-3 mb-4">
                <div className="px-3 py-1 rounded-full bg-[#6366F1]/10 text-[#6366F1] text-sm font-medium">
                  Coming Soon
                </div>
                <div className="h-5 w-px bg-[#D1D5DB]"></div>
                <div className="text-[#6B7280] text-sm font-medium flex items-center gap-1">
                  <Bell size={14} className="text-[#6366F1]" />
                  <span>Be the first to know</span>
                </div>
              </div>

              {/* Headline */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
                <span className="bg-gradient-to-r from-[#6366F1] to-[#A78BFA] text-transparent bg-clip-text">
                  Your AI Study Companion
                </span>
                <br />
                is Almost Here
              </h1>

              {/* Subheading */}
              <p className="text-lg text-[#4B5563] mb-6 leading-relaxed">
                SyncAI unifies your academic life - intelligently managing
                deadlines, optimizing study time, and maintaining your wellness
                in one powerful AI companion.
              </p>

              {/* Feature List */}
              <div className="space-y-3 mb-8">
                <FeatureItem
                  icon={<Clock size={18} className="text-[#6366F1]" />}
                  text="Smart academic planning that adapts to your learning style"
                />
                <FeatureItem
                  icon={<CheckCircle size={18} className="text-[#6366F1]" />}
                  text="Unified calendar across all platforms (Blackboard, Canvas, Email)"
                />
                <FeatureItem
                  icon={<BrainCircuit size={18} className="text-[#6366F1]" />}
                  text="AI-powered wellness monitoring to prevent burnout"
                />
              </div>

              {/* Waitlist Card */}
              <div className="bg-white rounded-xl shadow-lg border border-[#E5E7EB] p-6 max-w-md">
                <h2 className="text-xl font-bold mb-2">Join the Waitlist</h2>
                <p className="text-[#6B7280] mb-5">
                  We&apos;re launching soon! Be among the first to experience
                  SyncAI and get exclusive early access.
                </p>

                {submitted ? (
                  <div className="text-center py-5">
                    <div className="mx-auto w-14 h-14 bg-[#6366F1]/10 rounded-full flex items-center justify-center mb-3">
                      <CheckCircle size={28} className="text-[#6366F1]" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#111827] mb-2">
                      You&apos;re on the list!
                    </h3>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#4B5563] mb-1"
                      >
                        Email address
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-lg border border-[#D1D5DB] focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] outline-none transition"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-medium py-3 px-4 rounded-lg 
                        ${
                          loading
                            ? "opacity-80"
                            : "hover:shadow-lg hover:-translate-y-0.5"
                        } transition-all duration-200`}
                    >
                      {loading ? (
                        <>
                          <svg
                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Processing...
                        </>
                      ) : (
                        <>
                          Join Waitlist <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  </form>
                )}

                {/* Platform Availability */}
                <div className="mt-5 pt-5 border-t border-[#E5E7EB]">
                  <p className="text-[#6B7280] text-sm mb-2">
                    Available soon on all platforms:
                  </p>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-1.5">
                      <FaLaptop className="text-[#6366F1]" />
                      <span className="text-sm text-[#4B5563]">Web</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FaApple className="text-[#6366F1]" />
                      <span className="text-sm text-[#4B5563]">iOS</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FaAndroid className="text-[#6366F1]" />
                      <span className="text-sm text-[#4B5563]">Android</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Visual showcase */}
            <div className="w-full lg:w-1/2 h-full flex items-center justify-center mt-10 lg:mt-0 lg:ml-20">
              <div className="relative max-w-2xl">
                {/* Device mockups */}
                <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-[#E5E7EB] w-full mx-auto">
                  {/* Browser-like header */}
                  <div className="bg-[#F3F4F6] px-4 py-3 border-b border-[#E5E7EB] flex items-center">
                    <div className="flex gap-2 mr-4">
                      <div className="w-3 h-3 rounded-full bg-[#F87171]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#FBBF24]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#34D399]"></div>
                    </div>
                    <div className="flex-1 bg-white rounded-md h-6 flex items-center justify-center">
                      <p className="text-xs text-[#6B7280]">hisyncai.com</p>
                    </div>
                  </div>

                  {/* App preview image - LARGER SIZE */}
                  <img
                    src="/web_demo.png"
                    alt="SyncAI Dashboard Preview"
                    className="w-full h-auto object-cover"
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/api/placeholder/600/400";
                    }}
                  />

                  {/* Fade overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent flex items-end justify-center pb-8">
                    <div className="text-center">
                      <p className="text-[#111827] font-medium mb-3">
                        Coming Soon
                      </p>
                      <button className="bg-[#6366F1] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#4F46E5] transition">
                        Join Waitlist
                      </button>
                    </div>
                  </div>
                </div>

                {/* Mobile preview */}
                <div className="absolute -right-4 lg:-right-8 -bottom-8 w-[200px] h-[400px] bg-white rounded-[2rem] shadow-xl border border-[#E5E7EB] overflow-hidden rotate-6 transform hidden md:block">
                  {/* Status bar */}
                  <div className="bg-[#F3F4F6] px-4 py-2 flex justify-between items-center text-xs text-[#6B7280]">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-[#4B5563]"></div>
                      <div className="w-2 h-2 rounded-full bg-[#4B5563]"></div>
                      <div className="w-2 h-2 rounded-full bg-[#4B5563]"></div>
                    </div>
                  </div>

                  {/* Mobile app preview */}
                  <img
                    src="/mobile_demo.jpeg"
                    alt="SyncAI Mobile App"
                    className="w-full h-auto object-cover"
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/api/placeholder/200/360";
                    }}
                  />
                </div>

                {/* Decorative elements */}
                <div className="absolute -z-10 w-64 h-64 bg-[#6366F1]/10 rounded-full blur-xl -top-20 -left-20"></div>
                <div className="absolute -z-10 w-48 h-48 bg-[#A78BFA]/10 rounded-full blur-xl -bottom-12 right-12"></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      {/* <footer className="bg-white border-t border-[#E5E7EB] py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center">
              <BrainCircuit size={20} className="text-[#6366F1] mr-2" />
              <span className="text-[#4B5563] font-medium">SyncAI © 2025</span>
            </div>
            <div className="text-[#6B7280] text-sm">
              AI-powered study companion for academic success and wellbeing
            </div>
          </div>
        </div>
      </footer> */}
    </div>
  );
}
// Feature Item Component
const FeatureItem = ({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) => (
  <div className="flex items-start gap-3">
    <div className="mt-1 w-6 h-6 bg-[#6366F1]/10 rounded-full flex items-center justify-center flex-shrink-0">
      {icon}
    </div>
    <p className="text-[#4B5563]">{text}</p>
  </div>
);
