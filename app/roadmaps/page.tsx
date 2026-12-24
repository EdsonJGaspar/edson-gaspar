import { RoadmapExplorer } from "@/src/components/roadmap-explorer/RoadmapExplorer";
import { mockRoadmaps } from "@/src/data/roadmap-explorer";

export default function RoadmapsPage() {
  return (
    <div className="mx-auto w-full max-w-300 px-s-16 py-s-32 sm:px-s-24 sm:py-s-48">
      <h2 className="text-xl sm:text-2xl md:text-3xl text-center mb-3">
        Roadmaps
      </h2>
      <div className="sm:h-[min(800px,calc(100svh-var(--header-height)-64px))] sm:overflow-hidden sm:rounded-md sm:border sm:border-border">
        <RoadmapExplorer roadmaps={mockRoadmaps} />
      </div>
    </div>
  );
}
