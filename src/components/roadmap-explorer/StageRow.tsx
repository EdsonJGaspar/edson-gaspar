"use client";

import type { Stage } from "@/src/types/roadmap-explorer";
import { GroupColumn } from "./GroupColumn";
import { StageNode } from "./StageNode";

interface StageRowProps {
  stage: Stage;
  expandedGroupIds: string[];
  onToggleGroup: (groupId: string) => void;
  onSelectGroup: (groupId: string) => void;
  onSelectTopic: (groupId: string, topicId: string) => void;
}

export function StageRow({
  stage,
  expandedGroupIds,
  onToggleGroup,
  onSelectGroup,
  onSelectTopic,
}: StageRowProps) {
  const half = Math.ceil(stage.groups.length / 2);
  const leftGroups = stage.groups.slice(0, half);
  const rightGroups = stage.groups.slice(half);

  const columnProps = {
    expandedGroupIds,
    onToggleGroup,
    onSelectGroup,
    onSelectTopic,
  };

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-s-16">
      <GroupColumn groups={leftGroups} {...columnProps} />
      <StageNode stage={stage} />
      <GroupColumn groups={rightGroups} {...columnProps} />
    </div>
  );
}
