# Runtime configuration

Runtime configuration is provided by `public/runtime-config.json`. Next.js copies it to the static export root as `out/runtime-config.json`.

```json
{
  "apiUrl": "https://api.example.com",
  "siteName": "Studio Admin"
}
```

`EnvProvider` loads and validates this file in the browser before rendering its children. Client components can use `useRuntimeConfig()` or `useMycartApiUrl()`; shared API helpers use `resolveRuntimeUrl()` so requests and uploaded assets target the configured API origin.

Change the deployed `runtime-config.json` without rebuilding. Do not store secrets in this file because it is publicly downloadable. See `STATIC_DEPLOYMENT.md` for hosting and dynamic-route fallback requirements.
