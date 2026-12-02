/**
 * Runtime configuration loaded from environment variables
 * This module bridges server-side environment variables to client-side code
 */

export interface RuntimeConfig {
  apiUrl: string;
}

/**
 * Load runtime config from environment variables
 * This should be called only on the server
 */
export function loadRuntimeConfig(): RuntimeConfig {
  return {
    apiUrl: process.env.MYCART_API_URL || "http://localhost:3001",
  };
}
