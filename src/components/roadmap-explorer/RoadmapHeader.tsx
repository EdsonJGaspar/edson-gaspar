import { Brain, Map, Server } from "lucide-react";
import type { Roadmap } from "@/src/types/roadmap-explorer";

interface RoadmapHeaderProps {
  roadmap: Roadmap;
}

const ROADMAP_ICONS = {
  brain: Brain,
  server: Server,
} as const;

export function RoadmapHeader({ roadmap }: RoadmapHeaderProps) {
  const Icon = ROADMAP_ICONS[roadmap.icon as keyof typeof ROADMAP_ICONS] ?? Map;
  const groupCount = roadmap.stages.reduce(
    (total, stage) => total + stage.groups.length,
    0,
  );

  return (
    <div className="flex flex-wrap items-center gap-s-12 border-b border-border bg-card px-s-16 py-s-16 sm:px-s-24">
      <span className="inline-flex size-s-32 items-center justify-center rounded-sm border border-primary bg-primary/10 text-primary">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <h2 className="font-mono text-h3 text-foreground">{roadmap.title}</h2>
      <p className="font-mono text-caption text-muted-foreground">
        {roadmap.stages.length} etapas · {groupCount} grupos
      </p>
    </div>
  );
}
