"use client";

import { Button } from "@/components/ui/button";

interface OverlayProps {
  show: boolean;
  error?: string;
  onClose: () => void;
}

export function Overlay({ show, error, onClose }: OverlayProps) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="mx-4 w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl">
        {error ? (
          <>
            <p className="mb-4 text-sm text-destructive">{error}</p>
            <Button type="button" onClick={onClose} className="w-full">
              Close
            </Button>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Processing…</p>
        )}
      </div>
    </div>
  );
}
