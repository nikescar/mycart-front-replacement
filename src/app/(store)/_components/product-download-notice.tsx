"use client";

interface ProductDownloadNoticeProps {
  accountEnabled: boolean;
}

export function ProductDownloadNotice({ accountEnabled }: ProductDownloadNoticeProps) {
  return (
    <div className="rounded-lg border border-border bg-muted/50 p-4">
      <p className="text-sm text-muted-foreground">
        Digital product — delivered after payment.
        {accountEnabled && (
          <span>
            {" "}
            Access your files from{" "}
            <a href="/account" className="text-primary underline underline-offset-4 hover:no-underline">
              your account
            </a>
            .
          </span>
        )}
      </p>
    </div>
  );
}
