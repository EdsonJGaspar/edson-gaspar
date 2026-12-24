import {
  Brain,
  ChevronsDownUp,
  ChevronsUpDown,
  Map,
  Server,
} from "lucide-react";
import type { Roadmap } from "@/src/types/roadmap-explorer";

interface RoadmapHeaderProps {
  roadmap: Roadmap;
  allExpanded: boolean;
  onToggleAll: () => void;
}

const ROADMAP_ICONS = {
  brain: Brain,
  server: Server,
} as const;

export function RoadmapHeader({
  roadmap,
  allExpanded,
  onToggleAll,
}: RoadmapHeaderProps) {
  const Icon = ROADMAP_ICONS[roadmap.icon as keyof typeof ROADMAP_ICONS] ?? Map;
  const ToggleIcon = allExpanded ? ChevronsDownUp : ChevronsUpDown;

  return (
    <div className="flex flex-col items-center gap-s-4 px-s-16 py-s-16 sm:px-s-24">
      <div className="flex flex-wrap items-center justify-center gap-s-12">
        <span className="inline-flex size-s-32 items-center justify-center rounded-sm border border-primary text-primary">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <h2 className="font-mono text-h3 text-foreground sm:text-2xl md:text-3xl lg:text-4xl">
          {roadmap.title}
        </h2>
      </div>
      <button
        type="button"
        onClick={onToggleAll}
        className="inline-flex min-h-s-44 cursor-pointer items-center justify-center gap-s-4 rounded-sm border-0 bg-transparent px-s-12 py-s-8 font-mono text-small font-semibold text-foreground shadow-none hover:bg-transparent hover:shadow-none active:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:min-h-s-40"
      >
        <ToggleIcon className="size-4 text-foreground" aria-hidden="true" />
        <span>{allExpanded ? "Recolher tudo" : "Expandir tudo"}</span>
      </button>
    </div>
  );
}
