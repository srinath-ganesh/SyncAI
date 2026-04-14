// Updated profileService.ts
import { createClient } from "@/lib/supabase/client";
import { ProfileSchema, Profile } from "@/types/type";
import { apiRequest } from "@/lib/api/client";

interface IntelligenceFeedResponse {
  status?: boolean;
  feed?: unknown[];
  snapshot_metrics?: Record<string, unknown>;
}

interface IntelligenceWorkspaceResponse {
  status?: boolean;
  focus_now?: Record<string, unknown> | null;
  needs_action?: Record<string, unknown>[];
  planned?: Record<string, unknown>[];
  resync?: Record<string, unknown>[];
  updates?: Record<string, unknown>[];
  opportunities?: Record<string, unknown>[];
  snapshot_metrics?: Record<string, unknown>;
}

interface ResolveBlockResponse {
  status: boolean;
  calendar_event_id: string;
  resolution: "completed" | "partial" | "skipped";
  assignment_id?: string | null;
}

interface ResyncBlockResponse {
  status: boolean;
  previous_calendar_event_id: string;
  new_calendar_event_id: string;
  assignment_id?: string | null;
  new_start_time: string;
  new_end_time: string;
}

export const profileService = {
  // Get user Profile directly from Supabase
  async getCurrentUserProfile(): Promise<Profile | null> {
    const supabase = createClient();
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return null;

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error) {
        console.error("Error fetching profile:", error);
        return null;
      }

      return ProfileSchema.parse(data);
    } catch (error) {
      console.error("Unexpected error:", error);
      return null;
    }
  },

  // Update profile through backend API with centralized auth
  async updateProfile(profileData: Partial<Profile>): Promise<Profile> {
    try {
      const response = await apiRequest<unknown>(
        "PATCH",
        "/api/user/profile",
        profileData
      );

      return ProfileSchema.parse(response);
    } catch (error) {
      console.error("Error updating profile:", error);
      throw error;
    }
  },

  // Upload profile image
  async uploadProfileImage(file: File): Promise<{ image_url: string }> {
    try {
      // Create form data correctly
      const formData = new FormData();
      formData.append("file", file);

      // For debugging, log the FormData contents
      console.log("FormData entries:");
      for (const pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }

      const response = await apiRequest<{ image_url: string }>(
        "POST",
        "/api/user/upload-image",
        formData
      );
      return response;
    } catch (error) {
      console.error("Error uploading profile image:", error);
      throw error;
    }
  },

  // Integrate Piazza with Profile
  async integratePiazza(credentials: {
    email: string;
    password: string;
  }): Promise<unknown> {
    try {
      console.log("I am here");
      const response = await apiRequest<unknown>(
        "POST",
        "/api/user/piazza-login",
        credentials
      );

      return response;
    } catch (error) {
      console.error("Error integrating with Piazza:", error);
      throw error;
    }
  },

  /** Start Google Calendar OAuth; open returned authorization_url in the browser. */
  async startGoogleCalendarOAuth(): Promise<{ authorization_url: string }> {
    return await apiRequest<{ authorization_url: string }>(
      "POST",
      "/api/user/google-calendar/oauth/start",
      {}
    );
  },

  /** Pull latest events from Google Calendar into SyncAI. */
  async syncGoogleCalendar(): Promise<{
    status: boolean;
    stats: { imported: number; updated: number; skipped: number };
  }> {
    return await apiRequest("POST", "/api/user/google-calendar/sync", {});
  },

  // Integrate Gradescope with Profile
  async integrateGradescope(credentials: {
    email: string;
    password: string;
  }): Promise<unknown> {
    try {
      const response = await apiRequest<unknown>(
        "POST",
        "/api/user/gradescope-login",
        credentials
      );

      return response;
    } catch (error) {
      console.error("Error integrating with Gradescope:", error);
      throw error;
    }
  },

  // Disconnect from a service
  async disconnectService(serviceType: string): Promise<unknown> {
    try {
      const response = await apiRequest<unknown>(
        "DELETE",
        `/api/user/service/${serviceType}`,
        {}
      );

      return response;
    } catch (error) {
      console.error(`Error disconnecting from ${serviceType}:`, error);
      throw error;
    }
  },
  // Get upcoming deadlines for the current user
  /**
   * Fetch upcoming deadlines (assignments + calendar events) for the current user.
   * Always returns an array, even on error.
   */
  /**
   * Fetch all dashboard deadlines and summary from /api/deadline
   * Returns an object: { total_deadlines, priority_deadlines, all_deadlines }
   */
  async getAllDeadlines(): Promise<{
    total_deadlines: number;
    priority_deadlines: any[];
    all_deadlines: any[];
  }> {
    try {
      const resp = await apiRequest<any>("GET", "/api/user/deadlines");
      if (
        typeof resp?.total_deadlines === "number" &&
        Array.isArray(resp?.priority_deadlines) &&
        Array.isArray(resp?.all_deadlines)
      ) {
        return resp;
      } else {
        console.warn("Unexpected /api/deadline response:", resp);
        return {
          total_deadlines: 0,
          priority_deadlines: [],
          all_deadlines: [],
        };
      }
    } catch (error) {
      console.error("Failed to fetch all deadlines:", error);
      return {
        total_deadlines: 0,
        priority_deadlines: [],
        all_deadlines: [],
      };
    }
  },

  /**
   * Fetch active courses for the current user.
   * Always returns an array, even on error.
   */
  async getActiveCourses(): Promise<any[]> {
    try {
      const resp = await apiRequest<any[]>("GET", "/api/user/courses");
      if (Array.isArray(resp)) {
        return resp;
      } else {
        console.warn("Unexpected courses response:", resp);
        return [];
      }
    } catch (error) {
      console.error("Failed to fetch active courses:", error);
      return [];
    }
  },

  /**
   * Fetch past courses for the current user.
   * Always returns an array, even on error.
   */
  async getPastCourses(): Promise<any[]> {
    try {
      const resp = await apiRequest<any[]>("GET", "/api/user/past-courses");
      if (Array.isArray(resp)) {
        return resp;
      } else {
        console.warn("Unexpected past courses response:", resp);
        return [];
      }
    } catch (error) {
      console.error("Failed to fetch past courses:", error);
      return [];
    }
  },

  // Get alerts count for the current user
  // TODO: Replace with real API call
  async getAlertsCount(): Promise<number> {
    // return await apiRequest<number>("GET", "/api/user/alerts-count", {});
    return 0;
  },

  // Get user integration status
  async getUserIntegrations(): Promise<
    Record<
      string,
      {
        status: "connected" | "disconnected";
        lastSync: string | null;
        email?: string;
      }
    >
  > {
    try {
      const response = await apiRequest<any>(
        "GET",
        "/api/user/integrations",
        {}
      );

      // Convert API response to expected format
      const integrations: Record<string, any> = {};

      if (Array.isArray(response)) {
        response.forEach((integration) => {
          integrations[integration.service_type] = {
            status: integration.is_connected ? "connected" : "disconnected",
            lastSync: integration.last_sync_time,
            email: integration.auth_data?.email || null,
          };
        });
      }

      return integrations;
    } catch (error) {
      console.error("Error fetching user integrations:", error);
      throw error;
    }
  },

  /**
   * Fetch dynamic Intelligence Engine Priority Feed.
   */
  async getIntelligenceFeed(): Promise<{
    feed: unknown[];
    snapshot_metrics: Record<string, unknown>;
  }> {
    try {
      const resp = await apiRequest<IntelligenceFeedResponse>("GET", "/api/intelligence/priority-feed");
      if (resp?.status && Array.isArray(resp?.feed)) {
        return {
          feed: resp.feed,
          snapshot_metrics: resp.snapshot_metrics || {}
        };
      }
      return { feed: [], snapshot_metrics: {} };
    } catch (error) {
      console.error("Failed to fetch intelligence feed:", error);
      return { feed: [], snapshot_metrics: {} };
    }
  },

  /**
   * Fetch state-aware dashboard workspace buckets.
   */
  async getIntelligenceWorkspace(): Promise<{
    ok: boolean;
    focus_now: Record<string, unknown> | null;
    needs_action: Record<string, unknown>[];
    planned: Record<string, unknown>[];
    resync: Record<string, unknown>[];
    updates: Record<string, unknown>[];
    opportunities: Record<string, unknown>[];
    snapshot_metrics: Record<string, unknown>;
  }> {
    const empty = {
      ok: false,
      focus_now: null,
      needs_action: [] as Record<string, unknown>[],
      planned: [] as Record<string, unknown>[],
      resync: [] as Record<string, unknown>[],
      updates: [] as Record<string, unknown>[],
      opportunities: [] as Record<string, unknown>[],
      snapshot_metrics: {},
    };
    try {
      const resp = await apiRequest<IntelligenceWorkspaceResponse>("GET", "/api/intelligence/workspace");
      if (resp?.status) {
        return {
          ok: true,
          focus_now: resp.focus_now || null,
          needs_action: Array.isArray(resp.needs_action) ? resp.needs_action : [],
          planned: Array.isArray(resp.planned) ? resp.planned : [],
          resync: Array.isArray(resp.resync) ? resp.resync : [],
          updates: Array.isArray(resp.updates) ? resp.updates : [],
          opportunities: Array.isArray(resp.opportunities) ? resp.opportunities : [],
          snapshot_metrics: resp.snapshot_metrics || {},
        };
      }
      return empty;
    } catch (error) {
      console.error("Failed to fetch intelligence workspace:", error);
      return empty;
    }
  },

  /**
   * Resolve a planned study block as completed/partial/skipped.
   */
  async resolvePlannedBlock(
    calendar_event_id: string,
    resolution: "completed" | "partial" | "skipped"
  ): Promise<ResolveBlockResponse> {
    return await apiRequest<ResolveBlockResponse>("POST", "/api/intelligence/resolve-block", {
      calendar_event_id,
      resolution,
    });
  },

  /**
   * Reschedule a missed/partial block to next available slot.
   */
  async resyncPlannedBlock(
    calendar_event_id: string,
    duration_minutes = 60
  ): Promise<ResyncBlockResponse> {
    return await apiRequest<ResyncBlockResponse>("POST", "/api/intelligence/resync-block", {
      calendar_event_id,
      duration_minutes,
    });
  },
};
