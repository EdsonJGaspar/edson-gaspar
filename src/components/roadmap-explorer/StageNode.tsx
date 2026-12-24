"use client";

import { ChevronRight } from "lucide-react";
import { CollapsibleTrigger } from "@/components/ui/collapsible";
import type { Stage } from "@/src/types/roadmap-explorer";
import { cn } from "@/lib/utils";
import { focusRing, STAGE_CARD_ACCENT_CLASSES, subtleTransition } from "./tokens";

interface StageNodeProps {
  stage: Stage;
  open: boolean;
}

export function StageNode({ stage, open }: StageNodeProps) {
  return (
    <CollapsibleTrigger
      data-stage-card
      data-stage-id={stage.id}
      className={cn(
        "col-start-2 row-start-1 flex min-h-s-48 w-full cursor-pointer items-center gap-s-12 whitespace-nowrap rounded-md border bg-card px-s-16 py-s-12 text-left",
        STAGE_CARD_ACCENT_CLASSES[stage.accent],
        focusRing,
        subtleTransition,
        "hover:bg-accent",
      )}
    >
      <span className="inline-flex size-s-24 shrink-0 items-center justify-center rounded-sm border border-current font-mono text-caption">
        {String(stage.order).padStart(2, "0")}
      </span>
      <span className="flex-1 font-mono text-small font-semibold text-foreground">
        {stage.title}
      </span>
      <ChevronRight
        aria-hidden="true"
        className={cn(
          "size-4 shrink-0 transition-transform duration-(--duration-state-change) ease-state-change motion-reduce:transition-none",
          open && "rotate-90",
        )}
      />
    </CollapsibleTrigger>
  );
}
