"use client";

import { ChevronRight } from "lucide-react";
import type { Group } from "@/src/types/roadmap-explorer";
import { cn } from "@/lib/utils";
import { CollapsibleTrigger } from "@/components/ui/collapsible";
import { focusRing, subtleTransition } from "./tokens";

interface GroupCardProps {
  group: Group;
  expanded: boolean;
  onSelectTitle: () => void;
}

export function GroupCard({
  group,
  expanded,
  onSelectTitle,
}: GroupCardProps) {
  const count = group.topics.length;

  return (
    <div
      className={cn(
        "flex w-full items-center justify-between gap-s-8 rounded-md border border-border bg-card px-s-8 py-s-8",
        subtleTransition,
        "hover:border-primary hover:bg-accent/50",
      )}
    >
      <button
        type="button"
        onClick={onSelectTitle}
        className={cn(
          "flex min-h-s-48 min-w-0 flex-1 flex-col items-start justify-center gap-s-4 rounded-sm bg-transparent px-s-8 py-s-4 text-left hover:bg-transparent",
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
          "inline-flex size-s-48 shrink-0 items-center justify-center rounded-sm text-primary",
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
  );
}
