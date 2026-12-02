"use client";

import type { ReactNode } from "react";
import { createContext, useContext } from "react";

import type { RuntimeConfig } from "@/config/runtime-config";

const EnvContext = createContext<RuntimeConfig | undefined>(undefined);

export function EnvProvider({ config, children }: { config: RuntimeConfig; children: ReactNode }) {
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
