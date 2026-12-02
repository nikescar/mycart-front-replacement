/**
 * Runtime configuration loaded from public/runtime-config.json
 * This allows environment-specific configuration without rebuilding
 */

export interface RuntimeConfig {
  apiUrl: string;
  siteName: string;
}

const DEFAULT_CONFIG: RuntimeConfig = {
  apiUrl: "http://localhost:8080",
  siteName: "Studio Admin",
};

let configCache: RuntimeConfig | null = null;

export function getRuntimeApiUrl(): string {
  return configCache?.apiUrl ?? DEFAULT_CONFIG.apiUrl;
}

export function resolveRuntimeUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${getRuntimeApiUrl().replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

/**
 * Load runtime config from public/runtime-config.json
 * This should be called on the client side
 */
export async function loadRuntimeConfig(): Promise<RuntimeConfig> {
  // Return cached config if already loaded
  if (configCache !== null) {
    return configCache;
  }

  try {
    const response = await fetch("/runtime-config.json");
    if (!response.ok) {
      console.warn("Failed to load runtime config, using defaults");
      return DEFAULT_CONFIG;
    }
    const data: unknown = await response.json();
    if (
      typeof data === "object" &&
      data !== null &&
      "apiUrl" in data &&
      typeof data.apiUrl === "string" &&
      "siteName" in data &&
      typeof data.siteName === "string"
    ) {
      configCache = { apiUrl: data.apiUrl, siteName: data.siteName };
      return configCache;
    }

    throw new Error("Invalid runtime-config.json");
  } catch (error) {
    console.error("Error loading runtime config:", error);
    return DEFAULT_CONFIG;
  }
}
