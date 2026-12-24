"use client";

import type { Group } from "@/src/types/roadmap-explorer";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { GroupCard } from "./GroupCard";
import { TopicChips } from "./TopicChips";

interface GroupColumnProps {
  stageId: string;
  side: "left" | "right";
  groups: Group[];
  expandedGroupIds: string[];
  onToggleGroup: (groupId: string) => void;
  onSelectGroup: (groupId: string) => void;
  onSelectTopic: (groupId: string, topicId: string) => void;
}

export function GroupColumn({
  stageId,
  side,
  groups,
  expandedGroupIds,
  onToggleGroup,
  onSelectGroup,
  onSelectTopic,
}: GroupColumnProps) {
  return (
    <div className="flex flex-col gap-s-12">
      {groups.map((group, index) => {
        const expanded = expandedGroupIds.includes(group.id);
        const stagger =
          groups.length === 1
            ? side === "left"
              ? "-translate-y-s-32"
              : "translate-y-s-32"
            : index % 2 === 0
              ? "-translate-y-s-24"
              : "translate-y-s-24";

        return (
          <Collapsible
            key={group.id}
            open={expanded}
            onOpenChange={(open) => {
              if (open !== expanded) onToggleGroup(group.id);
            }}
          >
            <div
              className={cn(
                "mx-auto w-[90%] transition-transform motion-reduce:transition-none",
                stagger,
              )}
            >
              <GroupCard
                group={group}
                expanded={expanded}
                stageId={stageId}
                side={side}
                onSelectTitle={() => onSelectGroup(group.id)}
              >
                <CollapsibleContent className="px-s-8 pb-s-8">
                  <TopicChips
                    groupId={group.id}
                    topics={group.topics}
                    onSelectTopic={onSelectTopic}
                  />
                </CollapsibleContent>
              </GroupCard>
            </div>
          </Collapsible>
        );
      })}
    </div>
  );
}
