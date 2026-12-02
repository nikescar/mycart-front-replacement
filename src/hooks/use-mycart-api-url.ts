"use client";

import { useRuntimeConfig } from "@/providers/env-provider";

/**
 * Hook to access the MYCART API URL in client components
 */
export function useMycartApiUrl(): string {
  const { apiUrl } = useRuntimeConfig();
  return apiUrl;
}
