"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useState } from "react";

import type { RuntimeConfig } from "@/config/runtime-config";
import { loadRuntimeConfig } from "@/config/runtime-config";

const EnvContext = createContext<RuntimeConfig | undefined>(undefined);

export function EnvProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<RuntimeConfig | undefined>(undefined);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    loadRuntimeConfig()
      .then(setConfig)
      .catch((err) => {
        console.error("Failed to load runtime config:", err);
        setError(err);
      });
  }, []);

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-red-50 p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-900 mb-2">Configuration Error</h1>
          <p className="text-red-700 mb-4">Failed to load runtime configuration.</p>
          <p className="text-sm text-red-600 font-mono">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-current" />
          <p className="mt-4 text-gray-600">Loading configuration...</p>
        </div>
      </div>
    );
  }

  return <EnvContext.Provider value={config}>{children}</EnvContext.Provider>;
}

/**
 * Hook to access runtime configuration in client components
 * @throws Error if used outside of EnvProvider
 */
export function useRuntimeConfig(): RuntimeConfig {
  const config = useContext(EnvContext);
  if (!config) {
    throw new Error("useRuntimeConfig must be used within EnvProvider");
  }
  return config;
}
