"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  MessageSquare,
  Link as LinkIcon,
  User,
  Bell,
  LogOut,
  Plus,

  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { profileService } from "@/service";
import { Profile } from "@/types/type";
import Loader from "@/components/syncai/Loader";
import { useRouter } from "next/navigation";
import { authService } from "@/service";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setIsNotificationOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const fetchedProfile = await profileService.getCurrentUserProfile();
        setProfile(fetchedProfile);
      } catch (error) {
        console.error("Failed to fetch profile", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProfile();
  }, []);

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await authService.signOut();
      router.push("/sign-in");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const navigationItems = [
    { icon: Home, label: "Dashboard", href: "/dashboard" },
    { icon: MessageSquare, label: "Assistant", href: "/chat" },
    { icon: LinkIcon, label: "Integrations", href: "/integrations" },
    { icon: User, label: "Profile", href: "/profile" },
  ];

  if (isLoading) {
    return (
      <div className="h-screen w-full flex justify-center items-center bg-white">
        <Loader />
      </div>
    );
  }

  const renderHeaderTitle = () => {
    const isAssistant = pathname === "/chat";
    const item = navigationItems.find(i => i.href === pathname);

    return (
      <div className="flex items-center gap-3">
        <h1 className="text-[13px] font-bold text-slate-900 tracking-tight uppercase tracking-wider">
          {isAssistant ? "Sync Assistant" : (item?.label || "Workspace")}
        </h1>
        {isAssistant && (
          <div className="flex items-center gap-1.5 ml-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.4)]"></div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600/80">Online</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-background h-screen w-screen flex overflow-hidden font-sans">

      {/* Sidebar - Editorial Identity Panel */}
      <aside className="hidden md:flex w-64 h-full flex-col border-r border-border/50 bg-secondary/30 relative overflow-hidden z-40">

        {/* Subtle Background Pattern/Ornament */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 h-16 px-8 flex items-center border-b border-border/50">
          <Logo size={28} />
        </div>

        <nav className="relative z-10 flex-1 px-4 py-8 space-y-2">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300
                ${pathname === item.href
                  ? "bg-white text-slate-900 shadow-sm border border-slate-100/50"
                  : "text-slate-500 hover:bg-white/50 hover:text-slate-900"
                }`}
            >
              <item.icon size={18} strokeWidth={pathname === item.href ? 2.5 : 2} />
              <span className="text-xs font-bold tracking-widest uppercase">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Profile Footer */}
        <div className="relative z-10 p-4 border-t border-border/50">
          <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/50 transition-colors cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-[11px] font-bold text-slate-700 shadow-sm transition-all group-hover:border-slate-300">
                {profile?.name ? profile.name.slice(0, 2).toUpperCase() : "JD"}
              </div>
              <div className="max-w-[100px]">
                <p className="text-xs font-bold text-slate-800 truncate leading-none mb-1.5">{profile?.name || "Student"}</p>
                <p className="text-[9px] font-bold text-slate-400 truncate uppercase tracking-[0.1em]">{profile?.major || "Academic"}</p>
              </div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); handleLogout(); }} className="text-slate-400 hover:text-rose-500 transition-colors bg-white/50 backdrop-blur-sm p-2 rounded-lg hover:bg-rose-50 border border-slate-100/50">
              <LogOut size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-background shadow-[-10px_0_30px_rgba(0,0,0,0.02)] z-50">
        <header className="h-16 bg-white/60 backdrop-blur-md border-b border-slate-100/50 flex items-center justify-between px-6 md:px-10 z-30 sticky top-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-slate-400 hover:text-slate-900">
              <Menu size={20} />
            </button>
            {renderHeaderTitle()}
          </div>

          <div className="flex items-center gap-4">



            <div className="relative" ref={notificationRef}>
              <button
                className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all relative border border-transparent hover:border-slate-200"
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              >
                <Bell size={18} strokeWidth={2} />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-white animate-pulse"></span>
              </button>

              {isNotificationOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white/90 backdrop-blur-md rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="p-5 border-b border-white/50 flex justify-between items-center bg-slate-50/50">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Recent Updates</p>
                    <button onClick={() => setIsNotificationOpen(false)} className="text-slate-300 hover:text-slate-900 bg-white p-1 rounded-md shadow-sm border border-slate-100"><X size={14} /></button>
                  </div>
                  <div className="max-h-[300px] overflow-y-auto bg-white/60">
                    {[1, 2].map((n) => (
                      <div key={n} className="p-5 border-b border-slate-50 hover:bg-white cursor-pointer transition-colors group relative">
                        <div className="absolute left-0 top-0 w-1 h-full bg-slate-100 group-hover:bg-primary/40 transition-colors"></div>
                        <div className="pl-3">
                          <p className="text-xs font-bold text-slate-900 mb-1.5 group-hover:text-primary transition-colors">Action Required: Deadline Approaching</p>
                          <p className="text-[10px] text-slate-500 font-medium leading-relaxed">CS 301 Assignment is due in 4 hours. No submission detected.</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto custom-scrollbar p-6 md:py-8 md:px-10">
          {children}
        </main>
      </div>

      {/* Mobile Drawer (Simplistic) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] md:hidden animate-in fade-in duration-300" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="w-64 h-full bg-white shadow-2xl p-6 flex flex-col animate-in slide-in-from-left duration-300" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-10">
              <Logo size={28} />
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={20} /></button>
            </div>
            <div className="space-y-4">
              {navigationItems.map(item => (
                <Link key={item.href} href={item.href} className="flex items-center gap-5 text-sm font-bold text-slate-500 uppercase tracking-[0.1em] hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                    <item.icon size={18} />
                  </div>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeLayout;
