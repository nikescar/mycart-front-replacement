# Runtime Configuration

This project uses a runtime configuration system to pass environment variables from the server to client components.

## Setup

1. **Define the environment variable** in `.env.local` or your deployment config:
   ```env
   MYCART_API_URL=https://api.example.com
   ```

2. **In Server Components** - You can access it directly:
   ```typescript
   // app/page.tsx (Server Component)
   export default function Page() {
     const apiUrl = process.env.MYCART_API_URL;
     return <div>{apiUrl}</div>;
   }
   ```

3. **In Client Components** - Use the provided hook:
   ```typescript
   "use client";
   
   import { useMycartApiUrl } from "@/hooks/use-mycart-api-url";
   
   export default function MyComponent() {
     const apiUrl = useMycartApiUrl();
     
     useEffect(() => {
       fetch(`${apiUrl}/data`);
     }, [apiUrl]);
     
     return <div>API: {apiUrl}</div>;
   }
   ```

4. **Alternative: Using Context** directly:
   ```typescript
   "use client";
   
   import { useRuntimeConfig } from "@/providers/env-provider";
   
   export default function MyComponent() {
     const { apiUrl } = useRuntimeConfig();
     return <div>{apiUrl}</div>;
   }
   ```

## How It Works

The runtime configuration is loaded in the **root layout** (`src/app/layout.tsx`):

1. `loadRuntimeConfig()` reads `process.env.MYCART_API_URL` on the server
2. `EnvProvider` wraps the entire application and provides the config via React Context
3. Client components use the `useMycartApiUrl()` hook or `useRuntimeConfig()` to access the value

This approach ensures:
- ✅ Configuration is loaded once per server instance
- ✅ No hardcoded values in client bundles
- ✅ Dynamic configuration per deployment
- ✅ Type-safe access with TypeScript

## Deployment

When deploying, set the `MYCART_API_URL` environment variable:

**Docker:**
```dockerfile
ENV MYCART_API_URL=https://api.example.com
```

**Vercel:**
Set in project settings → Environment Variables

**Node.js Server:**
```bash
MYCART_API_URL=https://api.example.com npm start
```

## Adding More Runtime Config

To add more configuration values:

1. Update `src/config/runtime-config.ts`:
   ```typescript
   export interface RuntimeConfig {
     apiUrl: string;
     analyticsId: string;  // Add new field
   }
   
   export function loadRuntimeConfig(): RuntimeConfig {
     return {
       apiUrl: process.env.MYCART_API_URL || "http://localhost:3001",
       analyticsId: process.env.ANALYTICS_ID || "",  // Add new field
     };
   }
   ```

2. Use in client components:
   ```typescript
   const { apiUrl, analyticsId } = useRuntimeConfig();
   ```
