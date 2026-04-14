import { createClient } from "@/lib/supabase/client";
import axios, { AxiosInstance, AxiosRequestConfig } from "axios";

// Create a singleton for the API client
let apiClientInstance: AxiosInstance | null = null;

function getBackendBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_BACKEND_URL?.trim() || "";
  const base = raw.replace(/\/+$/, "");
  if (!base) {
    throw new Error(
      "NEXT_PUBLIC_BACKEND_URL is missing. Set it in .env.local to your FastAPI base URL (e.g. http://localhost:8000).",
    );
  }
  return base;
}

/** Human-readable message from FastAPI/axios errors (for toasts). */
export function getApiErrorMessage(error: unknown): string {
  const ax = error as {
    response?: { data?: { detail?: unknown }; status?: number };
    message?: string;
  };
  const detail = ax.response?.data?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) {
    return detail
      .map((item: { msg?: string }) => item?.msg)
      .filter(Boolean)
      .join("; ");
  }
  if (detail && typeof detail === "object" && "message" in detail) {
    return String((detail as { message: string }).message);
  }
  if (ax.message) return ax.message;
  return "Something went wrong";
}

export function invalidateAuthenticatedApiClient(): void {
  apiClientInstance = null;
}

export async function getAuthenticatedApiClient(): Promise<AxiosInstance> {
  // Return existing instance if available
  if (apiClientInstance) return apiClientInstance;

  const supabase = createClient();

  // Get the session to access the access token
  const { data: sessionData } = await supabase.auth.getSession();
  const accessToken = sessionData.session?.access_token;

  if (!accessToken) {
    throw new Error("No authentication token available");
  }

  const baseURL = getBackendBaseUrl();

  // Create the API client; Authorization is refreshed on every request (e.g. after OAuth redirect).
  apiClientInstance = axios.create({
    baseURL,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "ngrok-skip-browser-warning": "true",
    },
  });

  apiClientInstance.interceptors.request.use(async (config) => {
    const { data: sessionData } = await createClient().auth.getSession();
    const token = sessionData.session?.access_token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Add interceptor to handle token expiration
  apiClientInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
      // If we get a 401 error, the token might be expired
      if (error.response?.status === 401) {
        invalidateAuthenticatedApiClient();

        // Refresh the token using the refresh token if we plan to use it
        // await refreshToken();

        // Retry the request with the new token
        // return getAuthenticatedApiClient().then(client => client(error.config));
      }
      return Promise.reject(error);
    },
  );

  return apiClientInstance;
}

// Helper function to make authenticated requests
export async function apiRequest<T>(
  method: string,
  endpoint: string,
  data?: any,
  config?: AxiosRequestConfig,
): Promise<T> {
  const client = await getAuthenticatedApiClient();

  // Create a new config object to avoid mutation
  const requestConfig: AxiosRequestConfig = {
    ...config,
    method,
    url: endpoint,
  };

  if (data instanceof FormData) {
    // For FormData
    requestConfig.data = data;
    requestConfig.headers = {
      ...requestConfig.headers,
      "Content-Type": undefined,
    };
  } else if (data) {
    requestConfig.data = data;
  }

  try {
    const response = await client(requestConfig);
    return response.data;
  } catch (error) {
    console.error(`API request failed: ${method} ${endpoint}`, error);
    throw error;
  }
}
