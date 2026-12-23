"use client";

import type { Roadmap } from "@/src/types/roadmap-explorer";
import { StageRow } from "./StageRow";

interface RoadmapCanvasProps {
  roadmap: Roadmap;
  expandedGroupIds: string[];
  onToggleGroup: (groupId: string) => void;
  onSelectGroup: (groupId: string) => void;
  onSelectTopic: (groupId: string, topicId: string) => void;
}

export function RoadmapCanvas({
  roadmap,
  expandedGroupIds,
  onToggleGroup,
  onSelectGroup,
  onSelectTopic,
}: RoadmapCanvasProps) {
  return (
    <div
      id="roadmap-canvas"
      role="tabpanel"
      aria-labelledby={`roadmap-tab-${roadmap.id}`}
      tabIndex={0}
      className="min-h-0 flex-1 overflow-y-auto bg-background px-s-16 py-s-24 sm:px-s-24"
    >
      <div className="flex flex-col gap-s-48">
        {roadmap.stages.map((stage) => (
          <StageRow
            key={stage.id}
            stage={stage}
            expandedGroupIds={expandedGroupIds}
            onToggleGroup={onToggleGroup}
            onSelectGroup={onSelectGroup}
            onSelectTopic={onSelectTopic}
          />
        ))}
      </div>
    </div>
  );
}
