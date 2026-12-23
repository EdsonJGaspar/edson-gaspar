"use client";

import type { Roadmap } from "@/src/types/roadmap-explorer";
import { useRoadmapExplorer } from "@/src/hooks/useRoadmapExplorer";
import { Connectors } from "./Connectors";
import { DetailPanel } from "./DetailPanel";
import { ExplorerToolbar } from "./ExplorerToolbar";
import { RoadmapCanvas } from "./RoadmapCanvas";
import { RoadmapHeader } from "./RoadmapHeader";

export interface RoadmapExplorerProps {
  roadmaps: Roadmap[];
}

export function RoadmapExplorer({ roadmaps }: RoadmapExplorerProps) {
  const { state, actions, activeRoadmap } = useRoadmapExplorer(roadmaps);

  if (!activeRoadmap) return null;

  return (
    <div className="flex h-full min-h-0 flex-col bg-card">
      <ExplorerToolbar
        roadmaps={roadmaps}
        activeRoadmapId={state.activeRoadmapId}
        onSelectRoadmap={actions.setRoadmap}
        onExpandAll={actions.expandAll}
        onCollapseAll={actions.collapseAll}
      />
      <RoadmapHeader roadmap={activeRoadmap} />

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <RoadmapCanvas
          roadmap={activeRoadmap}
          expandedGroupIds={state.expandedGroupIds}
          onToggleGroup={actions.toggleGroup}
          onSelectGroup={actions.selectGroup}
          onSelectTopic={actions.selectTopic}
        />
        <Connectors />
        {state.selection && (
          <DetailPanel
            roadmap={activeRoadmap}
            selection={state.selection}
            onClose={actions.closePanel}
            onSelectTopic={actions.selectTopic}
          />
        )}
      </div>
    </div>
  );
}
