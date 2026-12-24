"use client";

import type { Roadmap } from "@/src/types/roadmap-explorer";
import { SegmentedTabs } from "@/components/SegmentedTabs";

interface ExplorerToolbarProps {
  roadmaps: Roadmap[];
  activeRoadmapId: string;
  onSelectRoadmap: (roadmapId: string) => void;
}

export function ExplorerToolbar({
  roadmaps,
  activeRoadmapId,
  onSelectRoadmap,
}: ExplorerToolbarProps) {
  return (
    <div className="flex flex-col gap-s-12 border-border bg-background px-s-16 py-s-12 sm:flex-row sm:items-center sm:justify-center sm:px-s-24">
      <SegmentedTabs
        options={roadmaps.map((roadmap) => ({
          value: roadmap.id,
          label: roadmap.title.replace(/^\[EXEMPLO\]\s*/, ""),
          "aria-controls": "roadmap-canvas",
        }))}
        value={activeRoadmapId}
        onValueChange={onSelectRoadmap}
        aria-label="Roadmaps disponíveis"
        className="[&_[data-segmented-tab]]:h-s-44 sm:[&_[data-segmented-tab]]:h-s-32"
      />
    </div>
  );
}
