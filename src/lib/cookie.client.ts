// Browser-only cookie utilities for static-export preferences.

function writeClientCookie(serializedCookie: string) {
  // biome-ignore lint/suspicious/noDocumentCookie: This project still uses document.cookie for broad browser support.
  document.cookie = serializedCookie;
}

export function setClientCookie(key: string, value: string, days = 365) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  writeClientCookie(`${key}=${encodeURIComponent(value)}; expires=${expires}; path=/; samesite=lax${secure}`);
}

export function getClientCookie(key: string) {
  const prefix = `${key}=`;
  const serialized = document.cookie
    .split("; ")
    .find((row) => row.startsWith(prefix))
    ?.slice(prefix.length);
  return serialized === undefined ? undefined : decodeURIComponent(serialized);
}

export function deleteClientCookie(key: string) {
  writeClientCookie(`${key}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`);
}
