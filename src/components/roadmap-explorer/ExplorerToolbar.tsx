"use client";

import type { Roadmap } from "@/src/types/roadmap-explorer";
import { cn } from "@/lib/utils";
import { SegmentedTabs } from "@/components/SegmentedTabs";
import { focusRing, subtleTransition } from "./tokens";

interface ExplorerToolbarProps {
  roadmaps: Roadmap[];
  activeRoadmapId: string;
  onSelectRoadmap: (roadmapId: string) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
}

export function ExplorerToolbar({
  roadmaps,
  activeRoadmapId,
  onSelectRoadmap,
  onExpandAll,
  onCollapseAll,
}: ExplorerToolbarProps) {
  return (
    <div className="flex flex-col gap-s-12 border-b border-border bg-background px-s-16 py-s-12 sm:flex-row sm:items-center sm:justify-between sm:px-s-24">
      <SegmentedTabs
        options={roadmaps.map((roadmap) => ({
          value: roadmap.id,
          label: roadmap.title.replace(/^\[EXEMPLO\]\s*/, ""),
          "aria-controls": "roadmap-canvas",
        }))}
        value={activeRoadmapId}
        onValueChange={onSelectRoadmap}
        aria-label="Roadmaps disponíveis"
      />

      <div className="flex items-center gap-s-8">
        <button
          type="button"
          onClick={onExpandAll}
          className={cn(
            "rounded-sm border border-border bg-card px-s-12 py-s-8 font-mono text-caption text-muted-foreground",
            focusRing,
            subtleTransition,
            "hover:border-primary hover:text-primary",
          )}
        >
          Expandir tudo
        </button>
        <button
          type="button"
          onClick={onCollapseAll}
          className={cn(
            "rounded-sm border border-border bg-card px-s-12 py-s-8 font-mono text-caption text-muted-foreground",
            focusRing,
            subtleTransition,
            "hover:border-primary hover:text-primary",
          )}
        >
          Recolher tudo
        </button>
      </div>
    </div>
  );
}
