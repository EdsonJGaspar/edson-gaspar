"use client";

import type { Group } from "@/src/types/roadmap-explorer";
import { cn } from "@/lib/utils";
import { focusRing, subtleTransition } from "./tokens";

interface GroupViewProps {
  group: Group;
  onSelectTopic: (groupId: string, topicId: string) => void;
}

export function GroupView({ group, onSelectTopic }: GroupViewProps) {
  return (
    <div className="flex flex-col gap-s-16">
      <div className="flex flex-col gap-s-8">
        <span className="font-mono text-caption uppercase tracking-wider text-primary">
          Grupo
        </span>
        <h3 className="font-mono text-h3 text-foreground">{group.title}</h3>
        <p className="font-body text-small text-muted-foreground">
          {group.description}
        </p>
      </div>

      {group.topics.length === 0 ? (
        <p className="font-mono text-caption text-muted-foreground">
          Este grupo ainda não tem tópicos.
        </p>
      ) : (
        <div className="flex flex-col gap-s-8">
          <span className="font-mono text-caption uppercase text-muted-foreground">
            {group.topics.length}{" "}
            {group.topics.length === 1 ? "tópico" : "tópicos"}
          </span>
          {group.topics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(group.id, topic.id)}
              className={cn(
                "flex flex-col gap-s-4 rounded-md border border-border bg-card px-s-16 py-s-12 text-left",
                focusRing,
                subtleTransition,
                "hover:border-primary",
              )}
            >
              <span className="font-mono text-small text-foreground">
                {topic.title}
              </span>
              <span className="font-body text-caption text-muted-foreground">
                {topic.description}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
