import { RoadmapExplorer } from "@/src/components/roadmap-explorer/RoadmapExplorer";
import { mockRoadmaps } from "@/src/data/roadmap-explorer";

export default function RoadmapsPage() {
  return (
    <div className="mx-auto w-full max-w-300 px-s-16 py-s-48 sm:px-s-24">
      <div className="h-[min(680px,calc(100svh-var(--header-height)-64px))] overflow-hidden rounded-md border border-border bg-card">
        <RoadmapExplorer roadmaps={mockRoadmaps} />
      </div>
    </div>
  );
}
