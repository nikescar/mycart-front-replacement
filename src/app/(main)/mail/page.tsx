import type { Metadata } from "next";

import { mails } from "./_components/data";
import { MailComponent } from "./_components/mail";

export const metadata: Metadata = {
  title: "Open Source Email Client with shadcn/ui",
  description:
    "Explore an open source email client with inbox navigation, message search, reading, replying, and archiving.",
  alternates: {
    canonical: "/mail",
  },
};

export default function Page() {
  return (
    <div className="h-dvh min-h-0 overflow-hidden">
      <MailComponent mails={mails} />
    </div>
  );
}
