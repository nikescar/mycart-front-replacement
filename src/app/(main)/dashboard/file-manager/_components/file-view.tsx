"use client";

import { useEffect, useState } from "react";

import { Grid2X2, List } from "lucide-react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import type { files as allFiles, FileManagerView } from "./data";
import { FileGridView } from "./file-grid-view";
import { FileListView } from "./file-list-view";

function readView(): FileManagerView {
  return new URLSearchParams(window.location.search).get("view") === "list" ? "list" : "grid";
}

export function FileView({ files }: { files: typeof allFiles }) {
  const [activeView, setActiveView] = useState<FileManagerView>("grid");

  useEffect(() => {
    const syncView = () => setActiveView(readView());
    syncView();
    window.addEventListener("popstate", syncView);
    return () => window.removeEventListener("popstate", syncView);
  }, []);

  function changeView(value: string) {
    if (value !== "grid" && value !== "list") return;

    const url = new URL(window.location.href);
    url.searchParams.set("view", value);
    window.history.replaceState(null, "", url);
    setActiveView(value);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-medium">All files</h2>
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          spacing={0}
          value={activeView}
          onValueChange={changeView}
          aria-label="File view"
        >
          <ToggleGroupItem value="grid">
            <Grid2X2 />
            Grid View
          </ToggleGroupItem>
          <ToggleGroupItem value="list">
            <List />
            List View
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      {activeView === "list" ? <FileListView files={files} /> : <FileGridView files={files} />}
    </div>
  );
}
