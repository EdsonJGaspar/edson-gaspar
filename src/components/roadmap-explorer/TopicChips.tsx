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
    <div className="flex min-w-0 flex-wrap gap-1.5">
      {topics.map((topic) => (
        <button
          key={topic.id}
          type="button"
          onClick={() => onSelectTopic(groupId, topic.id)}
          className={cn(
            "max-w-full min-w-0 break-words rounded-sm border border-border bg-background px-s-8 py-s-4 text-left font-mono text-caption text-muted-foreground",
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
