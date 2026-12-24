"use client";

import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import type { Group } from "@/src/types/roadmap-explorer";
import { cn } from "@/lib/utils";
import { CollapsibleTrigger } from "@/components/ui/collapsible";
import { focusRing, subtleTransition } from "./tokens";

interface GroupCardProps {
  group: Group;
  expanded: boolean;
  stageId: string;
  side: "left" | "right";
  onSelectTitle: () => void;
  children?: ReactNode;
}

export function GroupCard({
  group,
  expanded,
  stageId,
  side,
  onSelectTitle,
  children,
}: GroupCardProps) {
  const count = group.topics.length;

  return (
    <div
      className={cn(
        "w-full rounded-md border border-border bg-card",
        subtleTransition,
        "hover:border-primary hover:bg-accent/50",
      )}
    >
      <div
        data-topic-card
        data-stage-id={stageId}
        data-side={side}
        className="flex w-full items-center justify-between gap-s-8 px-s-8 py-s-8"
      >
        <button
          type="button"
          onClick={onSelectTitle}
          className={cn(
            "flex min-h-s-44 min-w-0 flex-1 flex-col items-start justify-center gap-s-4 text-left",
            focusRing,
          )}
        >
          <span className="font-mono text-small text-foreground">
            {group.title}
          </span>
          <span className="font-mono text-caption text-muted-foreground">
            {count} {count === 1 ? "tópico" : "tópicos"}
          </span>
        </button>
        <CollapsibleTrigger
          type="button"
          aria-label={`${expanded ? "Recolher" : "Expandir"} subtópicos de ${group.title}`}
          className={cn(
            "inline-flex size-s-44 shrink-0 items-center justify-center rounded-sm text-primary",
            focusRing,
            subtleTransition,
          )}
        >
          <ChevronRight
            className={cn(
              "size-4 transition-transform duration-(--duration-state-change) ease-state-change",
              expanded && "rotate-90",
            )}
            aria-hidden="true"
          />
        </CollapsibleTrigger>
      </div>
      {children}
    </div>
  );
}
