import type { ReactNode } from "react";

export const dynamic = "force-dynamic";

import { StoreFooter } from "./_components/store-footer";
import { StoreHeader } from "./_components/store-header";
import { StoreProviders } from "./providers";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <StoreProviders>
      <div className="flex min-h-screen flex-col bg-background">
        <StoreHeader />
        <main className="flex-1">{children}</main>
        <StoreFooter />
      </div>
    </StoreProviders>
  );
}
