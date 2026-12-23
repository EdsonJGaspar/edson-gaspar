"use client";

import type { Group } from "@/src/types/roadmap-explorer";
import { GroupCard } from "./GroupCard";
import { TopicChips } from "./TopicChips";

interface GroupColumnProps {
  groups: Group[];
  expandedGroupIds: string[];
  onToggleGroup: (groupId: string) => void;
  onSelectGroup: (groupId: string) => void;
  onSelectTopic: (groupId: string, topicId: string) => void;
}

export function GroupColumn({
  groups,
  expandedGroupIds,
  onToggleGroup,
  onSelectGroup,
  onSelectTopic,
}: GroupColumnProps) {
  return (
    <div className="flex flex-col gap-s-12">
      {groups.map((group) => {
        const expanded = expandedGroupIds.includes(group.id);

        return (
          <div key={group.id} className="flex flex-col gap-s-8">
            <GroupCard
              group={group}
              expanded={expanded}
              onSelect={() => {
                onToggleGroup(group.id);
                onSelectGroup(group.id);
              }}
            />
            {expanded && (
              <TopicChips
                groupId={group.id}
                topics={group.topics}
                onSelectTopic={onSelectTopic}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
