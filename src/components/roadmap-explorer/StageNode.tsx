import type { Stage } from "@/src/types/roadmap-explorer";
import { cn } from "@/lib/utils";
import { STAGE_ACCENT_CLASSES } from "./tokens";

interface StageNodeProps {
  stage: Stage;
}

export function StageNode({ stage }: StageNodeProps) {
  return (
    <div className="flex flex-col items-center gap-s-8 px-s-12 py-s-24 text-center">
      <span
        className={cn(
          "inline-flex items-center rounded-sm border px-s-12 py-s-4 font-mono text-caption uppercase",
          STAGE_ACCENT_CLASSES[stage.accent],
        )}
      >
        Etapa {stage.order}
      </span>
      <h3 className="font-mono text-small text-foreground">{stage.title}</h3>
    </div>
  );
}
