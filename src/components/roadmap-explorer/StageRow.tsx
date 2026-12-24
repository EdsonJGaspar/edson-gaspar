"use client";

import { useState } from "react";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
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
  const [open, setOpen] = useState(false);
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
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-s-64"
    >
      <GroupColumn
        stageId={stage.id}
        side="left"
        groups={leftGroups}
        {...columnProps}
      />
      <StageNode stage={stage} open={open} />
      <GroupColumn
        stageId={stage.id}
        side="right"
        groups={rightGroups}
        {...columnProps}
      />
      <CollapsibleContent
        data-stage-box
        data-stage-id={stage.id}
        className="col-start-2 row-start-2 w-[calc(100%+var(--spacing-s-24))] justify-self-center [contain:inline-size] duration-(--duration-surface-enter) ease-surface-enter"
      >
        <p className="mt-s-8 rounded-md border border-border bg-background px-s-16 py-s-12 text-center font-body text-small text-muted-foreground text-pretty">
          {stage.introduction}
        </p>
      </CollapsibleContent>
    </Collapsible>
  );
}
