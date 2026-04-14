"use client";
import React, { useState, useEffect } from "react";
import {
  Lock,
  Check,
  Calendar,
  AlertCircle,
  ExternalLink,
  Loader2,
  X,
  RefreshCw,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { profileService } from "@/service";
import { getApiErrorMessage } from "@/lib/api/client";
import { toast } from "sonner";
import Loader from "@/components/syncai/Loader";

// Define proper TypeScript interfaces
interface IntegrationStatus {
  status: "connected" | "disconnected";
  lastSync: string | null;
  email?: string;
  password?: string;
}

interface IntegrationsState {
  blackboard: IntegrationStatus;
  piazza: IntegrationStatus;
  gradescope: IntegrationStatus;
  google_calendar: IntegrationStatus;
  [key: string]: IntegrationStatus; // Index signature for dynamic access
}

interface Credentials {
  email: string;
  password: string;
}

interface IntegrationCardData {
  id: "blackboard" | "piazza" | "gradescope" | "google_calendar";
  title: string;
  description: string;
  details: string;
  icon: string | null;
  useOAuth: boolean;
}

const Integrations: React.FC = () => {
  const [userEmail, setUserEmail] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [integrations, setIntegrations] = useState<IntegrationsState>({
    blackboard: { status: "disconnected", lastSync: null },
    piazza: { status: "disconnected", lastSync: null, email: "" },
    gradescope: {
      status: "disconnected",
      lastSync: null,
      email: "",
      password: "",
    },
    google_calendar: { status: "disconnected", lastSync: null },
  });

  // Modal states
  const [activePlatform, setActivePlatform] = useState<string | null>(null);
  const [credentials, setCredentials] = useState<Credentials>({
    email: "",
    password: "",
  });

  // Error state for form validation
  const [formError, setFormError] = useState<string | null>(null);

  // Track loading state per integration rather than globally
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({
    blackboard: false,
    piazza: false,
    gradescope: false,
    google_calendar: false,
  });

  // Refresh state to trigger re-fetch after connection
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [googleCalendarManualSync, setGoogleCalendarManualSync] = useState(false);

  useEffect(() => {
    const fetchUserIntegrations = async () => {
      try {
        setIsLoading(true);
        const userProfile = await profileService.getCurrentUserProfile();
        if (userProfile && userProfile.email) {
          setUserEmail(userProfile.email);
          setCredentials(prev => ({ ...prev, email: userProfile.email }));
        }

        const userIntegrations = await profileService.getUserIntegrations();

        // Update the integrations state with fetched data
        setIntegrations((prev) => {
          const updated = { ...prev };
          Object.keys(userIntegrations).forEach((key) => {
            if (updated[key]) {
              updated[key] = userIntegrations[key];
            }
          });
          return updated;
        });

        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching user integrations:", error);
        setIsLoading(false);
        toast.error("Failed to fetch integrations");
      }
    };

    fetchUserIntegrations();
  }, [refreshTrigger]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const g = params.get("google_calendar");
    if (!g) return;
    if (g === "connected") {
      toast.success("Google Calendar connected", { duration: 5000 });
      setRefreshTrigger((n) => n + 1);
    } else if (g === "error") {
      const raw = params.get("message") || "Could not connect Google Calendar";
      let msg = raw;
      try {
        msg = decodeURIComponent(raw);
      } catch {
        /* use raw */
      }
      toast.error(msg, { duration: 7000 });
    }
    const path = window.location.pathname;
    window.history.replaceState({}, "", path);
  }, []);

  useEffect(() => {
    if (!activePlatform) {
      setCredentials((prev) => ({ ...prev, password: "" }));
      setFormError(null); // Clear any form errors when closing modal
    } else {
      // Set the default email but allow changes
      setCredentials({ email: userEmail, password: "" });
    }
  }, [activePlatform, userEmail]);

  const setLoadingFor = (platform: string, isLoading: boolean) => {
    setLoadingStates((prev) => ({
      ...prev,
      [platform]: isLoading,
    }));
  };

  const connectBlackboard = () => {
    setLoadingFor("blackboard", true);
    // Simulate OAuth flow
    window.setTimeout(() => {
      setIntegrations((prev) => ({
        ...prev,
        blackboard: {
          status: "connected",
          lastSync: new Date().toISOString(),
        },
      }));
      setLoadingFor("blackboard", false);

      // Show success toast
      toast.success("Connected to Blackboard", {
        duration: 5000,
      });
    }, 1500);
  };

  const connectWithCredentials = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    if (!activePlatform) return;

    // Reset form error
    setFormError(null);

    // Validate password
    if (!credentials.password.trim()) {
      setFormError("Password is required");
      return;
    }

    // Call our backend API for integration connection
    if (activePlatform === "piazza") {
      setLoadingFor(activePlatform, true);
      try {
        const response = await profileService.integratePiazza(credentials);
        // Handle successful connection
        if ((response as any).status) {
          toast.success("Connected to Piazza", {
            duration: 5000,
          });
          // Close the dialog
          setActivePlatform(null);

          // Refresh integrations data
          setRefreshTrigger((prev) => prev + 1);
        }
      } catch (error) {
        console.error("Error integrating with Piazza:", error);

        // Handle specific error types
        if ((error as any).response?.status === 401) {
          setFormError("Invalid credentials. Please check your password.");
        } else {
          setFormError("Failed to connect. Please try again later.");

          toast.error(
            "Connection Error: We couldn't connect to Piazza. Please try again."
          );
        }
      } finally {
        setLoadingFor(activePlatform, false);
      }
    } else if (activePlatform === "gradescope") {
      setLoadingFor(activePlatform, true);
      try {
        const response = await profileService.integrateGradescope(credentials);
        // Handle successful connection
        if ((response as any).status) {
          toast.success("Connected to Gradescope", {
            duration: 5000,
          });

          // Close the dialog
          setActivePlatform(null);

          // Refresh integrations data
          setRefreshTrigger((prev) => prev + 1);
        }
      } catch (error) {
        console.error("Error integrating with Gradescope:", error);

        // Handle specific error types
        if ((error as any).response?.status === 401) {
          setFormError("Invalid credentials. Please check your password.");
        } else {
          setFormError("Failed to connect. Please try again later.");
          toast.error(
            "Connection Error: We couldn't connect to Gradescope. Please try again."
          );
        }
      } finally {
        setLoadingFor(activePlatform, false);
      }
    }
  };

  const connectGoogleCalendar = async () => {
    setLoadingFor("google_calendar", true);
    try {
      const { authorization_url } =
        await profileService.startGoogleCalendarOAuth();
      window.location.href = authorization_url;
    } catch (error) {
      console.error("Google Calendar OAuth start failed:", error);
      toast.error(getApiErrorMessage(error), { duration: 7000 });
      setLoadingFor("google_calendar", false);
    }
  };

  const manualSyncGoogleCalendar = async () => {
    setGoogleCalendarManualSync(true);
    try {
      const res = await profileService.syncGoogleCalendar();
      const s = res?.stats ?? { imported: 0, updated: 0, skipped: 0 };
      toast.success(
        `Google Calendar synced · ${s.imported} new, ${s.updated} updated`,
        { duration: 5000 }
      );
      setRefreshTrigger((p) => p + 1);
    } catch (error) {
      console.error("Google Calendar manual sync failed:", error);
      toast.error(getApiErrorMessage(error), { duration: 7000 });
    } finally {
      setGoogleCalendarManualSync(false);
    }
  };

  const disconnect = async (service: string) => {
    setLoadingFor(service, true);
    try {
      await profileService.disconnectService(service);
      setIntegrations((prev) => ({
        ...prev,
        [service]: {
          status: "disconnected",
          lastSync: null,
          email: "",
          password: "",
        },
      }));

      // Show disconnection toast
      toast.success(`Disconnected from ${getPlatformName(service)}`, {
        duration: 5000,
      });
    } catch (error) {
      console.error(`Error disconnecting from ${service}:`, error);
      toast.error(
        `Disconnection Error: Failed to disconnect from ${getPlatformName(
          service
        )}. Please try again.`
      );
    } finally {
      setLoadingFor(service, false);
    }
  };

  const formatLastSync = (timestamp: string | null): string => {
    if (!timestamp) return "Never";
    return new Date(timestamp).toLocaleString();
  };

  // Get platform display name
  const getPlatformName = (platform: string | null): string => {
    switch (platform) {
      case "blackboard":
        return "Blackboard";
      case "piazza":
        return "Piazza";
      case "gradescope":
        return "Gradescope";
      case "google_calendar":
        return "Google Calendar";
      default:
        return "";
    }
  };

  // Integration cards data
  const integrationCards: IntegrationCardData[] = [
    {
      id: "blackboard",
      title: "Blackboard",
      description: "Connect to your course materials",
      details:
        "Sync assignments, announcements, and course materials from Blackboard.",
      icon: "/BlackboardLogo.png",
      useOAuth: true,
    },
    {
      id: "piazza",
      title: "Piazza",
      description: "Connect to discussion forums",
      details: "Sync discussion posts, announcements, and Q&A from Piazza.",
      icon: "/PiazzaLogo.png",
      useOAuth: false,
    },
    {
      id: "gradescope",
      title: "Gradescope",
      description: "Connect to assignments and grades",
      details: "Sync assignments, due dates, and grades from Gradescope.",
      icon: "/GradescopeLogo.jpeg",
      useOAuth: false,
    },
    {
      id: "google_calendar",
      title: "Google Calendar",
      description: "Connect to your personal calendar",
      details:
        "Events sync from Google about every 10 minutes and before you add a block in SyncAI. Changes you make here push to Google.",
      icon: null, // Will use Calendar icon component instead
      useOAuth: true,
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader message="Syncing your integrations..." size="md" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 pt-0 pb-24 md:pb-8 max-w-5xl">
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-3">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Integrations
          </h1>
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100/60 px-2.5 py-1 rounded-lg w-fit shadow-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse"></div>
            <span className="text-[9px] font-bold tracking-widest uppercase text-emerald-800">
              University ID: {userEmail}
            </span>
          </div>
        </div>
        <p className="text-slate-500 text-[15px] leading-relaxed">
          Connect your academic platforms to automatically sync assignments and materials into your workspace.
        </p>
      </div>

      <div className="mb-8 bg-[#F9F8F6] border border-slate-100/50 rounded-xl p-4 flex gap-3 items-start">
        <Lock className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
        <p className="text-[11px] font-bold text-slate-500 tracking-widest leading-relaxed uppercase">
          Zero-Knowledge Security. SyncAI uses secure OAuth where available and strongly encrypts all credentials. Passwords are never stored in plain text.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {integrationCards.map((card) => {
          const isConnected = integrations[card.id].status === "connected";
          return (
            <div
              key={card.id}
              className="group flex flex-col md:flex-row items-start md:items-center justify-between p-4 bg-white border border-slate-100/50 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-500/20 transition-all duration-300"
            >
              {/* Left Side: Icon & Info */}
              <div className="flex items-center gap-4 mb-4 md:mb-0 w-full md:w-auto">
                <div className="h-12 w-12 shrink-0 flex items-center justify-center bg-[#F9F8F6] border border-slate-100/50 rounded-xl group-hover:scale-105 transition-transform duration-300">
                  {card.icon ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={card.icon}
                      alt={`${card.title} logo`}
                      className="max-h-6 max-w-6 object-contain rounded"
                    />
                  ) : (
                    <Calendar size={20} className="text-slate-700" />
                  )}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold tracking-tight text-slate-900">
                      {card.title}
                    </h3>
                    {isConnected && (
                      <span className="flex items-center gap-1 bg-emerald-50 border border-emerald-100/50 text-emerald-700 text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-md">
                        <Check size={10} /> Active
                      </span>
                    )}
                  </div>

                  {isConnected ? (
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                        SY: {formatLastSync(integrations[card.id].lastSync)}
                      </span>
                      <span className="text-[10px] text-slate-200">|</span>
                      <span className="text-[10px] font-bold text-emerald-600/70 tracking-wider">
                        {integrations[card.id].email || userEmail}
                      </span>
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-500 font-medium">
                      {card.details}
                    </p>
                  )}
                </div>
              </div>

              {/* Right Side: Action Button */}
              <div className="shrink-0 w-full md:w-auto flex md:justify-end gap-2 flex-wrap md:flex-nowrap">
                {isConnected ? (
                  <>
                    {card.id === "google_calendar" && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 shrink-0 rounded-xl border-slate-200 bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200"
                        onClick={() => void manualSyncGoogleCalendar()}
                        disabled={
                          googleCalendarManualSync || loadingStates[card.id]
                        }
                        title="Pull latest events from Google Calendar"
                        aria-label="Sync Google Calendar now"
                      >
                        {googleCalendarManualSync ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <RefreshCw className="h-4 w-4" />
                        )}
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      className="w-full md:w-auto h-9 px-4 rounded-xl bg-white border border-rose-100 text-rose-500 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors text-[10px] font-bold tracking-widest uppercase"
                      onClick={() => disconnect(card.id)}
                      disabled={loadingStates[card.id]}
                    >
                      {loadingStates[card.id] ? (
                        <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                      ) : null}
                      Disconnect
                    </Button>
                  </>
                ) : (
                  <Button
                    className="w-full md:w-auto h-9 px-4 rounded-xl bg-slate-900 text-white hover:bg-emerald-600 hover:scale-[1.02] shadow-sm transition-all duration-300 text-[10px] font-bold tracking-widest uppercase"
                    onClick={() => {
                      if (card.useOAuth) {
                        if (card.id === "blackboard") connectBlackboard();
                        else if (card.id === "google_calendar")
                          void connectGoogleCalendar();
                      } else {
                        setActivePlatform(card.id);
                      }
                    }}
                    disabled={loadingStates[card.id]}
                  >
                    {loadingStates[card.id] ? (
                      <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                    ) : card.useOAuth ? (
                      <ExternalLink size={12} className="mr-1.5" />
                    ) : (
                      <Lock size={12} className="mr-1.5" />
                    )}
                    {card.useOAuth ? "Add OAuth" : "Add Credentials"}
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Credentials Modal */}
      <Dialog
        open={!!activePlatform}
        onOpenChange={(open) => !open && setActivePlatform(null)}
      >
        <DialogContent className="sm:max-w-md bg-[#F9F8F6] border-slate-100/50 rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-md font-bold tracking-tight text-slate-900 uppercase">
              Connect to {getPlatformName(activePlatform)}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={connectWithCredentials} className="space-y-5 py-4">
            <div className="space-y-1.5">
              <Label htmlFor="platform-email" className="text-[10px] font-bold tracking-widest uppercase text-slate-500">
                Identity Profile
              </Label>
              <Input
                id="platform-email"
                value={credentials.email}
                readOnly
                className="bg-white border-slate-200/60 shadow-sm rounded-xl focus-visible:ring-emerald-500/30 transition-shadow text-slate-600 font-medium h-10 placeholder:text-[10px] placeholder:tracking-widest"
                placeholder="EMAIL PROFILE..."
                required
              />
              <p className="text-[9px] font-bold tracking-widest uppercase text-emerald-600/70 mt-1 pl-1">
                Automatically mapping to university email
              </p>
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="platform-password"
                className="text-[10px] font-bold tracking-widest uppercase text-slate-500"
              >
                {getPlatformName(activePlatform)} Password
              </Label>
              <Input
                id="platform-password"
                type="password"
                placeholder="ENTER CREDENTIALS..."
                value={credentials.password}
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
                className={`bg-white h-10 border-slate-200/60 shadow-sm rounded-xl focus-visible:ring-emerald-500/30 transition-shadow placeholder:text-[10px] placeholder:tracking-widest ${formError ? "border-rose-500 focus-visible:ring-rose-500/30" : ""}`}
                required
              />
            </div>

            {/* Form Error Message */}
            {formError && (
              <div className="bg-rose-50 border border-rose-100/50 rounded-lg p-3 flex gap-2 items-start mt-2">
                <X size={14} className="text-rose-500 mt-0.5" />
                <p className="text-[10px] font-bold uppercase tracking-wide text-rose-600">{formError}</p>
              </div>
            )}

            <DialogFooter className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setActivePlatform(null)}
                disabled={
                  activePlatform ? loadingStates[activePlatform] : false
                }
                className="w-full sm:flex-1 rounded-xl text-[11px] font-bold tracking-widest uppercase border-slate-200 hover:bg-slate-50 transition-colors h-10"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="w-full sm:flex-1 bg-slate-900 hover:bg-emerald-600 hover:scale-[1.02] text-white transition-all duration-300 rounded-xl text-[11px] font-bold tracking-widest uppercase shadow-md h-10"
                disabled={
                  activePlatform ? loadingStates[activePlatform] : false
                }
              >
                {activePlatform && loadingStates[activePlatform] ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Connecting
                  </>
                ) : (
                  "Initiate Sync"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Integrations;
