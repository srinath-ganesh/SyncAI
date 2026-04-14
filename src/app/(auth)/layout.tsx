// components/layouts/AuthLayout.jsx
import React from "react";
import { Zap, Target, Calendar, Bell } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      
      {/* Left Column - Editorial Identity Panel */}
      <div className="hidden md:flex md:w-5/12 bg-secondary/30 p-12 flex-col justify-between border-r border-border/50 relative overflow-hidden">
        
        {/* Subtle Background Pattern/Ornament */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10">
          <Logo size={44} className="mb-16" />
          
          <div className="space-y-12">
            <div className="max-w-sm">
              <h1 className="text-4xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
                The student intelligence layer.
              </h1>
              <p className="text-lg text-muted-foreground font-medium leading-relaxed">
                One unified action layer for fragmented campus life. Less likely to miss something important.
              </p>
            </div>

            <div className="space-y-8">
              {/* Pillar 1 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center shadow-sm shrink-0">
                  <Zap size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground tracking-tight">Unified Signal Layer</h3>
                  <p className="text-sm text-muted-foreground font-medium leading-normal">
                    Sync your Canvas, Blackboard, Piazza, and inbox into one stream.
                  </p>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center shadow-sm shrink-0">
                  <Target size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground tracking-tight">Prioritization Engine</h3>
                  <p className="text-sm text-muted-foreground font-medium leading-normal">
                    AI that knows what matters now based on weight and deadlines.
                  </p>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center shadow-sm shrink-0">
                  <Calendar size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground tracking-tight">The Planning Layer</h3>
                  <p className="text-sm text-muted-foreground font-medium leading-normal">
                    Turn scattered obligations into an executable study plan.
                  </p>
                </div>
              </div>

              {/* Pillar 4 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center shadow-sm shrink-0">
                  <Bell size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground tracking-tight">Proactive Support</h3>
                  <p className="text-sm text-muted-foreground font-medium leading-normal">
                    System-level nudges when a high-risk workload is detected.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 pt-12 border-t border-border/50">
          <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase opacity-60">
            © 2026 SyncAI. Pain First, AI Second.
          </p>
        </div>
      </div>

      {/* Right Column - Content */}
      <div className="w-full md:w-7/12 flex justify-center items-center p-8 bg-background">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
