"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Hexagon } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export default function LandingPage() {
  return (
    <div className="bg-background min-h-screen text-foreground font-sans selection:bg-primary/20 selection:text-primary">

      {/* Editorial Navigation */}
      <nav className="w-full relative z-50 pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">

          <Logo size={40} />

          <div className="hidden md:flex items-center gap-12">
            <Link href="#philosophy" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-tight">The Problem</Link>
            <Link href="#experience" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-tight">The Workspace</Link>
            <Link href="#access" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-tight">Access</Link>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/sign-in" className="px-8 py-2.5 bg-foreground text-background text-sm font-bold rounded-full shadow-md hover:bg-primary transition-all tracking-widest uppercase">
              Log in
            </Link>
          </div>
        </div>
      </nav>

      {/* Editorial Hero Section */}
      <section className="pt-32 pb-24 border-b border-border/50 bg-background overflow-hidden">

        {/* Embedded Keyframes for Hero Visualization */}
        <style dangerouslySetInnerHTML={{
          __html: `
          @keyframes flow-right {
            0% { transform: translateX(0) scale(0.5); opacity: 0; }
            20% { transform: translateX(20px) scale(1); opacity: 1; }
            80% { transform: translateX(80px) scale(1); opacity: 1; }
            100% { transform: translateX(100px) scale(0.5); opacity: 0; }
          }
          @keyframes pulse-ring {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(15, 118, 110, 0.4); }
            70% { transform: scale(1); box-shadow: 0 0 0 15px rgba(15, 118, 110, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(15, 118, 110, 0); }
          }
          .animate-flow-slow { animation: flow-right 3s infinite cubic-bezier(0.4, 0, 0.2, 1); }
          .animate-flow-medium { animation: flow-right 2.5s infinite cubic-bezier(0.4, 0, 0.2, 1) 0.5s; }
          .animate-flow-fast { animation: flow-right 2s infinite cubic-bezier(0.4, 0, 0.2, 1) 1s; }
          .animate-engine { animation: pulse-ring 3s infinite cubic-bezier(0.4, 0, 0.2, 1); }
        `}} />

        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16 relative z-10">

          {/* Left Column: Vision Statement */}
          <div className="flex-[1.2] lg:flex-[1.3] flex flex-col items-start w-full z-20 pr-4 lg:pr-12">

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-6 animate-in fade-in zoom-in-95 duration-1000">
              The Antidote to Academic Chaos
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-[5rem] font-bold tracking-tighter text-foreground leading-[1.05] mb-6 max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
              One unified student <br className="hidden md:block lg:hidden" />
              action layer.
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground font-medium leading-relaxed max-w-xl mb-10 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
              SyncAI is the student intelligence layer for fragmented campus life. We turn scattered information from Canvas, Blackboard, Piazza, and your inbox into prioritized action.
            </p>

            <div className="flex items-center w-full animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
              <Link href="/sign-in" className="group px-10 py-5 bg-primary text-primary-foreground text-sm font-bold uppercase tracking-widest rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-4 w-full sm:w-auto">
                Launch Workspace
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Narrative Animation Diagram */}
          <div className="flex-1 w-full min-w-[300px] lg:min-w-[480px] min-h-[450px] lg:min-h-[550px] flex items-center justify-center relative animate-in fade-in zoom-in-95 duration-1000 delay-500 mt-12 lg:mt-0 lg:translate-x-12 z-10">

            {/* Storytelling Keyframes */}
            <style dangerouslySetInnerHTML={{
              __html: `
              @keyframes chaos-absorb-1 {
                0% { transform: translate(-30px, 40px) rotate(-8deg) scale(0.8); opacity: 0; }
                15% { opacity: 1; }
                50% { transform: translate(10px, 0px) rotate(0deg) scale(0.7); opacity: 1; }
                80% { transform: translate(50px, -15px) rotate(15deg) scale(0.1); opacity: 0; }
                100% { opacity: 0; }
              }
               @keyframes chaos-absorb-2 {
                0% { transform: translate(-30px, -40px) rotate(8deg) scale(0.8); opacity: 0; }
                15% { opacity: 1; }
                50% { transform: translate(10px, 0px) rotate(0deg) scale(0.7); opacity: 1; }
                80% { transform: translate(50px, 15px) rotate(-15deg) scale(0.1); opacity: 0; }
                100% { opacity: 0; }
              }
               @keyframes chaos-absorb-3 {
                0% { transform: translate(-40px, 0px) rotate(-2deg) scale(0.8); opacity: 0; }
                15% { opacity: 1; }
                50% { transform: translate(10px, 0px) rotate(2deg) scale(0.7); opacity: 1; }
                80% { transform: translate(40px, 0px) rotate(-5deg) scale(0.1); opacity: 0; }
                100% { opacity: 0; }
              }
              @keyframes engine-pulse {
                0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(15, 118, 110, 0.2); border-color: rgba(15, 118, 110, 0.3); }
                50% { transform: scale(1.05); box-shadow: 0 0 0 25px rgba(15, 118, 110, 0); border-color: rgba(15, 118, 110, 0.8); }
                100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(15, 118, 110, 0); border-color: rgba(15, 118, 110, 0.3); }
              }
              @keyframes emit-clean {
                0% { transform: translateX(-30px); opacity: 0; }
                30% { transform: translateX(0); opacity: 1; }
                80% { transform: translateX(0); opacity: 1; }
                100% { transform: translateX(30px); opacity: 0; }
              }
              .anim-chaos-1 { animation: chaos-absorb-1 4.5s infinite cubic-bezier(0.4, 0, 0.2, 1); }
              .anim-chaos-2 { animation: chaos-absorb-2 4.5s infinite cubic-bezier(0.4, 0, 0.2, 1) 1.5s; }
              .anim-chaos-3 { animation: chaos-absorb-3 4.5s infinite cubic-bezier(0.4, 0, 0.2, 1) 3.0s; }
              .anim-engine { animation: engine-pulse 2.5s infinite ease-in-out; }
              .anim-emit-1 { animation: emit-clean 4.5s infinite cubic-bezier(0.4, 0, 0.2, 1) 0.5s; }
              .anim-emit-2 { animation: emit-clean 4.5s infinite cubic-bezier(0.4, 0, 0.2, 1) 2.0s; }
              .anim-emit-3 { animation: emit-clean 4.5s infinite cubic-bezier(0.4, 0, 0.2, 1) 3.5s; }

              @media (max-width: 1024px) {
                @keyframes chaos-absorb-mobile {
                  0% { transform: translate(0, 40px) scale(0.8); opacity: 0; }
                  15% { opacity: 1; }
                  50% { transform: translate(0, 0) scale(0.7); opacity: 1; }
                  80% { transform: translate(0, -15px) scale(0.1); opacity: 0; }
                  100% { opacity: 0; }
                }
                .anim-chaos-1, .anim-chaos-2, .anim-chaos-3 { animation-name: chaos-absorb-mobile; }
              }
            `}} />

            {/* Structural Connection Pipelines */}
            <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none opacity-40">

              {/* Left: Signal Capture Funnel (Dashed lines reaching into chaos) */}
              <div className="absolute left-[10%] w-[32%] top-[calc(50%-45px)] h-[2px] border-t-2 border-dashed border-primary/40 origin-right -rotate-[12deg] -z-10"></div>
              <div className="absolute left-[10%] w-[32%] top-[50%] h-[2px] border-t-2 border-dashed border-primary/50 -z-10"></div>
              <div className="absolute left-[10%] w-[32%] top-[calc(50%+45px)] h-[2px] border-t-2 border-dashed border-primary/40 origin-right rotate-[12deg] -z-10"></div>

              {/* Right: Output Manifold (Solid Data Bus) */}
              {/* Main trunk exiting Engine */}
              <div className="absolute left-[calc(50%+40px)] w-[15%] lg:w-[20%] top-[50%] h-[2px] bg-primary/50 -z-10"></div>

              {/* Vertical Splitter */}
              <div className="absolute right-[25%] lg:right-[20%] top-[calc(50%-75px)] h-[150px] w-[2px] bg-primary/50 -z-10 rounded-full text-transparent">|</div>

              {/* 3 Horizontal Branch Lines routing to output cards */}
              <div className="absolute right-[10%] lg:right-[5%] w-[15%] top-[calc(50%-75px)] h-[2px] bg-primary/50 -z-10"></div>
              <div className="absolute right-[10%] lg:right-[5%] w-[15%] top-[50%] h-[2px] bg-primary/50 -z-10"></div>
              <div className="absolute right-[10%] lg:right-[5%] w-[15%] top-[calc(50%+75px)] h-[2px] bg-primary/50 -z-10"></div>
            </div>

            {/* Left Side: The "Chaos" */}
            <div className="absolute left-0 lg:-left-8 w-[180px] h-full flex items-center justify-center z-10 pointer-events-none">

              {/* Chaos Block 1: Canvas Assignment */}
              <div className="absolute w-[150px] bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-blue-100 p-3 anim-chaos-1 opacity-0">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 bg-blue-500 rounded-md"></div>
                  <span className="text-[9px] font-bold text-blue-600 uppercase tracking-widest">Canvas Alert</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full mb-1"></div>
                <div className="w-2/3 h-2 bg-slate-100 rounded-full"></div>
              </div>

              {/* Chaos Block 2: Piazza Mention */}
              <div className="absolute w-[160px] bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-amber-100 p-3 anim-chaos-2 opacity-0">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 bg-amber-500 rounded-md rotate-45 transform"></div>
                  <span className="text-[9px] font-bold text-amber-600 uppercase tracking-widest">Piazza Post</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full mb-1"></div>
                <div className="w-3/4 h-2 bg-slate-100 rounded-full mb-1"></div>
                <div className="w-1/2 h-2 bg-slate-100 rounded-full"></div>
              </div>

              {/* Chaos Block 3: Unknown Email */}
              <div className="absolute w-[140px] bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-rose-100 p-3 anim-chaos-3 opacity-0">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 bg-rose-500 rounded-md"></div>
                  <span className="text-[9px] font-bold text-rose-600 uppercase tracking-widest">Urgent Email</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full mb-1"></div>
                <div className="w-1/2 h-2 bg-slate-100 rounded-full"></div>
              </div>
            </div>

            {/* Center: SyncAI Processing Engine */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-32 h-32 lg:w-36 lg:h-36 bg-white rounded-[2rem] border-2 border-primary/20 flex flex-col items-center justify-center anim-engine shadow-[0_0_40px_rgba(15,118,110,0.08)] relative overflow-hidden">
                <Hexagon className="text-primary fill-primary/5 mb-1" size={48} strokeWidth={2} />
                <span className="text-[10px] sm:text-xs font-mono text-primary font-black uppercase tracking-widest mt-2 opacity-90 text-center">Sync Engine</span>
              </div>
            </div>

            {/* Right Side: The Unified Action Plan */}
            <div className="absolute right-0 lg:-right-8 w-[190px] h-full flex flex-col justify-center gap-3 z-10">

              {/* Unified Block 1 */}
              <div className="w-full bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-3 flex flex-col anim-emit-1 opacity-0 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-rose-400"></div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-2">High Priority</span>
                <div className="flex items-center justify-between ml-2">
                  <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">CS301 Project</span>
                  <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 font-bold">Today</span>
                </div>
              </div>

              {/* Unified Block 2 */}
              <div className="w-full bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-3 flex flex-col anim-emit-2 opacity-0 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-amber-400"></div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-2">Medium Priority</span>
                <div className="flex items-center justify-between ml-2">
                  <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">Piazza Review</span>
                  <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 font-bold">Tmrw</span>
                </div>
              </div>

              {/* Unified Block 3 */}
              <div className="w-full bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-3 flex flex-col anim-emit-3 opacity-0 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-400"></div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-2">Low Priority</span>
                <div className="flex items-center justify-between ml-2">
                  <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">Read Syllabus</span>
                  <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 font-bold">Wed</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Delicate Academic Pull-Quote Transition */}
      <section id="philosophy" className="py-24 border-t border-border bg-secondary/10 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-6 text-center">

          {/* Delicate Top Ornament */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-primary/20"></div>
            <Hexagon className="w-4 h-4 text-primary/40 fill-primary/5" strokeWidth={1.5} />
            <div className="w-12 h-px bg-primary/20"></div>
          </div>

          {/* Constrained, highly readable text */}
          <p className="text-xl md:text-[26px] font-medium tracking-tight text-slate-700 leading-relaxed text-balance">
            "Students do not have one coherent academic experience. They manage school across LMS platforms, email, course discussion tools, and calendars."
          </p>

          {/* Subtle consequence tag */}
          <div className="mt-8 flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse"></div>
              <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500">
                The Result: Missed Deadlines & Context Switching
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Minimalist Feature Flow */}
      <section id="experience" className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-32">

          {/* Pillar 1 */}
          <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
            <div className="flex-1 space-y-6">
              <span className="text-primary font-bold tracking-widest uppercase text-xs">Pillar 01 / Unified Signal Layer</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                Bring together fragmented student signals.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                SyncAI unifies assignments, deadlines, announcements, class schedules, and campus opportunities. You no longer have to keep checking five different places to know what matters.
              </p>
            </div>
            <div className="flex-[1.5] w-full min-h-[400px] flex flex-col sm:flex-row items-center justify-center lg:justify-end relative gap-8 lg:gap-12 pl-0 lg:pl-12">

              <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes scan-beam {
                  0% { transform: translateY(-30px); opacity: 0; }
                  10% { opacity: 1; }
                  80% { transform: translateY(220px); opacity: 1; }
                  90% { opacity: 0; }
                  100% { transform: translateY(240px); opacity: 0; }
                }
                @keyframes text-highlight {
                  0%, 45% { transform: scaleX(0); }
                  55%, 90% { transform: scaleX(1); }
                  100% { transform: scaleX(0); }
                }
                @keyframes card-spawn {
                  0%, 50% { transform: scale(0.9) translateX(-20px); opacity: 0; }
                  65%, 90% { transform: scale(1) translateX(0); opacity: 1; }
                  100% { transform: scale(0.9) translateX(10px); opacity: 0; }
                }
                .anim-scanner { animation: scan-beam 4s infinite linear; }
                .anim-pdf-highlight { animation: text-highlight 4s infinite cubic-bezier(0.4, 0, 0.2, 1); transform-origin: left; }
                .anim-spawn { animation: card-spawn 4s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }
                @keyframes pulse-extract {
                  0%, 100% { transform: scale(1); box-shadow: 0 4px 12px rgba(15,118,110,0.1); }
                  50% { transform: scale(1.1); box-shadow: 0 8px 24px rgba(15,118,110,0.2); }
                }
                .anim-extract { animation: pulse-extract 2s infinite ease-in-out; }
              `}} />

              {/* Left Side: The "Dead Text" Syllabus PDF */}
              <div className="w-56 h-72 bg-white rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.06)] border border-slate-200 relative overflow-hidden flex flex-col">
                {/* Fake MacOS Window Header */}
                <div className="h-7 w-full border-b border-slate-100 bg-slate-50 flex items-center px-3 z-10 gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                </div>

                {/* PDF Content Area */}
                <div className="p-5 flex-1 relative">
                  <span className="block text-[10px] font-black tracking-widest uppercase text-slate-800 mb-5">CS301_Syllabus.pdf</span>

                  <div className="w-full h-2 bg-slate-100 rounded-full mb-3"></div>
                  <div className="w-3/4 h-2 bg-slate-100 rounded-full mb-8"></div>

                  {/* Critical Deadline Line to be extracted */}
                  <span className="block text-[7px] font-bold text-rose-500 uppercase tracking-widest mb-1.5">Weight: 25% of Grade</span>
                  <div className="flex items-center gap-3 relative mb-8">
                    <span className="text-[10px] font-mono text-slate-800 font-bold relative z-10">OCT 16</span>
                    <div className="flex-1 h-3 bg-slate-200 rounded-[2px] relative z-10"></div>
                    {/* Magical Highlight Overlay */}
                    <div className="absolute -left-1 -top-1 -bottom-1 right-0 bg-primary/20 rounded-sm anim-pdf-highlight z-0 border border-primary/30"></div>
                  </div>

                  <div className="w-full h-2 bg-slate-100 rounded-full mb-3"></div>
                  <div className="w-1/2 h-2 bg-slate-100 rounded-full"></div>
                </div>

                {/* AI Scanner Beam Overlay */}
                <div className="absolute left-0 right-0 h-16 bg-gradient-to-b from-primary/0 via-primary/5 to-primary/20 border-b-2 border-primary z-20 anim-scanner shadow-[0_10px_20px_rgba(15,118,110,0.1)]"></div>
              </div>

              {/* Center: Transformation Node */}
              <div className="w-10 h-10 rounded-full bg-background border-2 border-primary/20 shadow-md flex items-center justify-center z-20 hidden md:flex shrink-0 anim-extract">
                <ArrowRight className="w-4 h-4 text-primary" />
              </div>

              {/* Right Side: The "Live Signal" Unified Card */}
              <div className="w-60 bg-white rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-primary/30 p-5 anim-spawn">
                <div className="flex items-center gap-2 mb-4">
                  <Hexagon className="w-4 h-4 text-primary fill-primary/10" />
                  <span className="text-[9px] font-black text-primary uppercase tracking-widest">Extracted Signal</span>
                </div>
                <h3 className="text-sm font-bold text-slate-800 mb-1">Midterm 01</h3>
                <span className="block text-[11px] font-mono font-bold text-slate-500 mb-4">Thu, Oct 16 • CS301</span>

                <div className="w-full h-8 bg-primary/10 rounded-lg border border-primary/20 flex items-center justify-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                  <span className="text-[9px] font-black text-primary uppercase tracking-widest">Synced to Horizon</span>
                </div>
              </div>

            </div>
          </div>

          {/* Pillar 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-16 md:gap-24">
            <div className="flex-1 space-y-6">
              <span className="text-primary font-bold tracking-widest uppercase text-xs">Pillar 02 / Prioritization Engine</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                Prioritize exactly what matters now.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                The system determines what is urgent, what is at risk of being missed, and what can wait. Our action layer turns scattered obligations into a realistic plan, putting an end to reactive behavior.
              </p>
            </div>
            <div className="flex-[1.5] w-full min-h-[400px] flex flex-col items-center justify-center lg:justify-start relative pr-0 lg:pr-12">

              <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes heavy-task {
                  0%, 25% { transform: translateY(110px) scale(0.9); box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05); border-color: #f1f5f9; z-index: 10; }
                  45%, 85% { transform: translateY(-40px) scale(1.05); box-shadow: 0 25px 50px -12px rgba(15,118,110, 0.2); border-color: rgba(15,118,110,0.5); z-index: 30; }
                  100% { transform: translateY(110px) scale(0.9); box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05); border-color: #f1f5f9; z-index: 10; }
                }
                @keyframes light-task {
                  0%, 25% { transform: translateY(-40px) scale(1.05); box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1); opacity: 1; z-index: 20; border-color: #e2e8f0; }
                  45%, 85% { transform: translateY(60px) scale(0.95); box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05); opacity: 0.6; z-index: 10; border-color: #f1f5f9; }
                  100% { transform: translateY(-40px) scale(1.05); box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1); opacity: 1; z-index: 20; border-color: #e2e8f0; }
                }
                @keyframes sort-beam {
                  0%, 20% { transform: translateY(-160px); opacity: 0; }
                  25% { opacity: 1; }
                  40% { transform: translateY(160px); opacity: 1; }
                  45%, 100% { transform: translateY(160px); opacity: 0; }
                }
                .anim-heavy { animation: heavy-task 6s infinite cubic-bezier(0.4, 0, 0.2, 1); }
                .anim-light { animation: light-task 6s infinite cubic-bezier(0.4, 0, 0.2, 1); }
                .anim-beam { animation: sort-beam 6s infinite cubic-bezier(0.4, 0, 0.2, 1); }
              `}} />

              {/* The "Sorting Engine" Container */}
              <div className="relative w-full max-w-md h-80 flex flex-col items-center justify-center">

                {/* The Sorting Beam */}
                <div className="absolute left-0 right-0 h-[2px] bg-primary z-40 anim-beam shadow-[0_0_15px_rgba(15,118,110,0.6)]">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-primary text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest hidden sm:block">Sorting via Gravity</div>
                </div>

                {/* Top (Initial State): The "Due Tomorrow" low-gravity task */}
                <div className="absolute w-[80%] bg-white rounded-xl border border-slate-200 p-5 shadow-md flex items-center justify-between anim-light origin-center transition-colors duration-500">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                      <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">Due Tomorrow</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-800">History Reading Quiz</h4>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Weight</span>
                    <span className="text-lg font-black text-slate-400">2%</span>
                  </div>
                </div>

                {/* Bottom (Initial State): The "High Gravity" task */}
                <div className="absolute w-[85%] bg-white rounded-xl border border-slate-100 p-6 shadow-sm flex items-center justify-between anim-heavy origin-center transition-colors duration-500">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                      <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Due Next Week</span>
                    </div>
                    <h4 className="text-base font-extrabold text-slate-800 mb-2">Algorithms Final Project</h4>
                    <div className="flex items-center gap-2 px-2.5 py-1 bg-primary/10 rounded border border-primary/20 w-max">
                      <Hexagon className="w-3 h-3 text-primary fill-primary/20" strokeWidth={2.5} />
                      <span className="text-[9px] text-primary font-black uppercase tracking-widest">High Gravity Alert</span>
                    </div>
                  </div>
                  <div className="w-14 h-14 rounded-full border-[3px] border-primary flex items-center justify-center bg-primary/5 shadow-inner">
                    <span className="text-base font-black text-primary">30%</span>
                  </div>
                </div>

                {/* Minimal ambient shadow at the bottom of the container */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-48 h-1 bg-slate-200 rounded-[100%] blur-sm -z-10"></div>

              </div>

            </div>
          </div>

          {/* Pillar 3 */}
          <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
            <div className="flex-1 space-y-6">
              <span className="text-primary font-bold tracking-widest uppercase text-xs">Pillar 03 / Proactive Support</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                An engine that anticipates your moves.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                SyncAI does not wait for prompts. It notices when a packed deadline week approaches, checks in on your workload, suggests study blocks to avoid cramming, and nudges you when needed.
              </p>
            </div>
            <div className="flex-[1.5] w-full min-h-[400px] flex items-center justify-center lg:justify-end relative pl-0 lg:pl-12">

              <style dangerouslySetInnerHTML={{
                __html: `
                 @keyframes pop-nudge {
                   0%, 40% { transform: scale(0.9) translateY(40px); opacity: 0; }
                   50%, 85% { transform: scale(1) translateY(0); opacity: 1; }
                   95%, 100% { transform: scale(0.9) translateY(-20px); opacity: 0; }
                 }
                 @keyframes graph-spike {
                   0%, 30% { height: 20%; background-color: #e2e8f0; box-shadow: none; }
                   45%, 85% { height: 90%; background-color: #f43f5e; box-shadow: 0 0 20px rgba(244,63,94,0.3); }
                   100% { height: 20%; background-color: #e2e8f0; box-shadow: none; }
                 }
                 @keyframes simulate-click {
                   0%, 65% { opacity: 0; transform: scale(1.5) translate(10px, 10px); }
                   70% { opacity: 1; transform: scale(1) translate(0, 0); }
                   75%, 90% { opacity: 0; transform: scale(0.8) translate(0, 0); }
                   100% { opacity: 0; }
                 }
                 .anim-pop-nudge { animation: pop-nudge 7s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }
                 .anim-graph { animation: graph-spike 7s infinite ease-in-out; }
                 .anim-pointer { animation: simulate-click 7s infinite cubic-bezier(0.4, 0, 0.2, 1); }
               `}} />

              {/* Background: The Invisible Workload Tracker */}
              <div className="absolute inset-0 flex items-center justify-center opacity-50 z-0">
                <div className="w-full max-w-xs sm:max-w-sm h-48 lg:h-56 border-b-2 border-l-2 border-slate-300 flex items-end justify-between px-6 pb-0 pt-4 gap-4">
                  <div className="w-full bg-slate-200 rounded-t-md h-[30%]"></div>
                  <div className="w-full bg-slate-200 rounded-t-md h-[25%]"></div>
                  <div className="w-full bg-slate-200 rounded-t-md h-[40%]"></div>
                  <div className="w-full rounded-t-md anim-graph relative transition-all duration-500 origin-bottom border-t-2 border-transparent group">
                    {/* Warning Spike Label */}
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs font-black text-rose-500 uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Spike</div>
                  </div>
                  <div className="w-full bg-slate-200 rounded-t-md h-[20%]"></div>
                </div>
              </div>

              {/* Foreground: The Nudge Intervention */}
              <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl lg:rounded-[2rem] border border-slate-200 p-6 lg:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.12)] relative z-20 anim-pop-nudge">

                {/* Glowing Alert Beacon */}
                <div className="absolute -top-3 -right-3 lg:-top-4 lg:-right-4 w-8 h-8 lg:w-10 lg:h-10 bg-primary rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(15,118,110,0.4)]">
                  <div className="w-3 h-3 lg:w-4 lg:h-4 bg-white rounded-full animate-ping"></div>
                  <div className="w-2 h-2 lg:w-3 lg:h-3 bg-white rounded-full absolute"></div>
                </div>

                {/* Nudge Header */}
                <div className="flex items-center gap-4 mb-5 border-b border-slate-100 pb-5">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Hexagon className="text-primary fill-primary/10" size={24} strokeWidth={2} />
                  </div>
                  <div>
                    <span className="text-[9px] lg:text-[10px] font-black tracking-widest text-primary uppercase block mb-1">System Intervention</span>
                    <h4 className="text-sm lg:text-base font-bold text-slate-800">High-Risk Crunch Detected</h4>
                  </div>
                </div>

                {/* Content */}
                <p className="text-xs lg:text-sm text-slate-600 leading-relaxed font-medium mb-6">
                  You have <span className="text-rose-500 font-extrabold bg-rose-50 px-1 py-0.5 rounded">3 major deadlines</span> colliding on Thursday. The engine recommends scheduling a <span className="text-primary font-extrabold bg-primary/10 px-1 py-0.5 rounded">2-hour study block</span> tomorrow to stabilize your workload.
                </p>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 relative">
                  <div className="flex-1 py-3 lg:py-4 bg-primary rounded-xl text-xs font-bold text-white tracking-widest text-center uppercase shadow-md hover:bg-primary/90 transition-colors cursor-pointer border-2 border-primary">
                    Auto-Schedule
                  </div>
                  <div className="flex-1 py-3 lg:py-4 bg-secondary rounded-xl text-xs font-bold text-slate-500 tracking-widest text-center uppercase border-2 border-slate-200 cursor-pointer">
                    Dismiss
                  </div>

                  {/* Simulated "Click Pointer" interaction */}
                  <div className="absolute left-[25%] top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/20 border border-black/30 flex items-center justify-center anim-pointer z-30 shadow-lg pointer-events-none backdrop-blur-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Elegant CTA */}
      <section id="access" className="py-32 border-t border-border bg-secondary/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-center">
          <div className="max-w-3xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-8">
              Less likely to miss something important.
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              SyncAI is a unified workspace that interprets your academic signals so you don't have to. Set up your classes today and start turning obligations into realistic plans.
            </p>
            <Link href="/sign-in" className="inline-flex items-center gap-3 px-10 py-5 bg-foreground text-background text-base font-medium rounded-full hover:bg-primary transition-all shadow-xl">
              Enter the Intelligence Layer
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Minimalist Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo size={28} />
          <div className="text-sm text-muted-foreground font-medium">
            © 2026 SyncAI. Pain first, AI second.
          </div>
        </div>
      </footer>
    </div>
  );
}
