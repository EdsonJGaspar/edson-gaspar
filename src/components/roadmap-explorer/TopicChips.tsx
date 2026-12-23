"use client";

import type { Topic } from "@/src/types/roadmap-explorer";
import { cn } from "@/lib/utils";
import { focusRing, subtleTransition } from "./tokens";

interface TopicChipsProps {
  groupId: string;
  topics: Topic[];
  onSelectTopic: (groupId: string, topicId: string) => void;
}

export function TopicChips({
  groupId,
  topics,
  onSelectTopic,
}: TopicChipsProps) {
  if (topics.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-s-8 px-s-8">
      {topics.map((topic) => (
        <button
          key={topic.id}
          type="button"
          onClick={() => onSelectTopic(groupId, topic.id)}
          className={cn(
            "rounded-sm border border-border bg-background px-s-8 py-s-4 font-mono text-caption text-muted-foreground",
            focusRing,
            subtleTransition,
            "hover:border-primary hover:text-primary",
          )}
        >
          {topic.title}
        </button>
      ))}
    </div>
  );
}
