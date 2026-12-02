import { FolderPlus, Upload } from "lucide-react";
import type { Metadata } from "next";

import { Button } from "@/components/ui/button";

import { files, folders } from "./_components/data";
import { FileManagerToolbar } from "./_components/file-manager-toolbar";
import { FileView } from "./_components/file-view";
import { FoldersSection } from "./_components/folders-section";

export const metadata: Metadata = {
  title: "Open Source File Manager with shadcn/ui",
  description:
    "Explore an open source file manager for browsing, organizing, uploading, and viewing files and folders.",
  alternates: {
    canonical: "/dashboard/file-manager",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl leading-none tracking-tight">My files</h1>
          <p className="text-muted-foreground text-sm">Organize, share, and find workspace files.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <FolderPlus data-icon="inline-start" />
            New folder
          </Button>
          <Button>
            <Upload data-icon="inline-start" />
            Upload
          </Button>
        </div>
      </div>
      <FileManagerToolbar />
      <FoldersSection folders={folders} />
      <FileView files={files} />
    </div>
  );
}
