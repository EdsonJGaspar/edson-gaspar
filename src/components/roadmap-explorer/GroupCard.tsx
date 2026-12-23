"use client";

import { ChevronDown } from "lucide-react";
import type { Group } from "@/src/types/roadmap-explorer";
import { cn } from "@/lib/utils";
import { focusRing, subtleTransition } from "./tokens";

interface GroupCardProps {
  group: Group;
  expanded: boolean;
  onSelect: () => void;
}

export function GroupCard({ group, expanded, onSelect }: GroupCardProps) {
  const count = group.topics.length;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={expanded}
      className={cn(
        "flex w-full items-center justify-between gap-s-12 rounded-md border border-border bg-card px-s-16 py-s-12 text-left",
        focusRing,
        subtleTransition,
        "hover:border-primary hover:bg-accent/50",
      )}
    >
      <span className="flex flex-col gap-s-4">
        <span className="font-mono text-small text-foreground">
          {group.title}
        </span>
        <span className="font-mono text-caption text-muted-foreground">
          {count} {count === 1 ? "tópico" : "tópicos"}
        </span>
      </span>
      <ChevronDown
        className={cn("size-4 shrink-0 text-primary", expanded && "rotate-180")}
        aria-hidden="true"
      />
    </button>
  );
}
