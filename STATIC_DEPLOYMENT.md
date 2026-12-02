# Static deployment

The project uses Next.js static export (`output: "export"`). `npm run build` generates the complete deployable site in `out/`.

## Runtime configuration

`public/runtime-config.json` is copied to `out/runtime-config.json` during the build. The browser reads this file at startup, so the API URL can be changed after building:

```json
{
  "apiUrl": "https://api.example.com",
  "siteName": "Studio Admin"
}
```

No `NEXT_PUBLIC_` values or Node.js environment variables are needed by the static bundle. Keep `runtime-config.json` at the deployed site root.

## API and asset requests

Static exports do not support Next.js rewrites. Client API calls and upload URLs are resolved against `apiUrl` in `runtime-config.json`. The API must therefore allow the frontend origin with CORS and support credentialed requests if cookie-based authentication is used.

## Deploy

```bash
npm run build
```

Upload the contents of `out/` to the static host root. Any static server can be used, for example:

```bash
npx serve out
```

The release workflow archives the contents of `out/`, so extraction produces `index.html` and `runtime-config.json` at the archive root.

## Runtime dynamic routes

Product and CMS slugs are loaded from the API in the browser. The export contains placeholder pages for:

- `/products/__product__/`
- `/__page__/`

Configure the host to rewrite unknown product and CMS URLs to these files while preserving the browser URL:

```nginx
location /products/ {
  try_files $uri $uri/ /products/__product__/index.html;
}

location / {
  try_files $uri $uri/ $uri/index.html /__page__/index.html;
}
```

Known static routes should be resolved by the host before the CMS fallback. The browser reads the preserved pathname to request the actual product or CMS slug.

## Browser cookies

Theme, layout, sidebar, and mail-panel preferences are stored in non-HttpOnly browser cookies. The pre-hydration script reads layout preferences before first paint. Authentication credentials must be managed by the external API with the appropriate CORS, `SameSite`, and `Secure` settings; they cannot be created as HttpOnly cookies by a static frontend.
