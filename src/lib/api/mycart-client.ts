import { resolveRuntimeUrl } from "@/config/runtime-config";
import type { ApiResponse } from "@/lib/types/mycart";

let _accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  _accessToken = token;
}

export function getAccessToken(): string | null {
  return _accessToken;
}

export async function apiGet<T = unknown>(url: string): Promise<ApiResponse<T>> {
  return handleRequest<T>(url, { credentials: "include", method: "GET" });
}

export async function apiPost<T = unknown>(url: string, body?: unknown): Promise<ApiResponse<T>> {
  return handleRequest<T>(url, buildOptions("POST", body));
}

export async function apiPatch<T = unknown>(url: string, body?: unknown): Promise<ApiResponse<T>> {
  return handleRequest<T>(url, buildOptions("PATCH", body));
}

async function handleRequest<T>(url: string, options: RequestInit, isRetry = false): Promise<ApiResponse<T>> {
  try {
    const headers: Record<string, string> = {
      ...(options.headers as Record<string, string>),
    };
    if (_accessToken) {
      headers["Authorization"] = `Bearer ${_accessToken}`;
    }

    const response = await fetch(resolveRuntimeUrl(url), { ...options, headers });

    if (response.status === 401 && !isRetry) {
      const refreshed = await attemptRefresh();
      if (refreshed) {
        return handleRequest<T>(url, { ...options, headers: {} }, true);
      }
      _accessToken = null;
      return { success: false, message: "Session expired", status: 401 };
    }

    if (response.status === 204) {
      return { success: true, status: 204 };
    }

    const text = await response.text();
    const data = text ? JSON.parse(text) : {};

    if (!response.ok) {
      return {
        success: false,
        message: extractErrorMessage(data),
        result: data.result ?? data,
        status: response.status,
      };
    }

    return { ...data, status: response.status } as ApiResponse<T>;
  } catch (error) {
    if (error instanceof SyntaxError) {
      return { success: false, message: "Invalid response format" };
    }
    return { success: false, message: (error as Error).message ?? "Network error" };
  }
}

async function attemptRefresh(): Promise<boolean> {
  try {
    const res = await fetch(resolveRuntimeUrl("/api/customer/refresh"), {
      method: "POST",
      credentials: "include",
    });
    if (!res.ok) return false;
    const data = await res.json();
    if (data?.success && data?.result?.access_token) {
      _accessToken = data.result.access_token;
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

function extractErrorMessage(data: Record<string, unknown>): string {
  if (typeof data?.message === "string") return data.message;
  if (typeof data?.error === "string") return data.error;
  return "Request failed";
}

function buildOptions(method: "POST" | "PATCH", body?: unknown): RequestInit {
  const options: RequestInit = { credentials: "include", method };
  if (body) {
    if (body instanceof FormData) {
      options.body = body;
    } else if (typeof body === "object" && Object.keys(body).length > 0) {
      options.body = JSON.stringify(body);
      options.headers = { "Content-Type": "application/json" };
    } else {
      options.body = body as BodyInit;
    }
  }
  return options;
}
