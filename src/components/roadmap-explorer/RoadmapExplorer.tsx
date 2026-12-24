"use client";

import { useRef, useState } from "react";
import type { Roadmap } from "@/src/types/roadmap-explorer";
import {
  getRoadmapGroupIds,
  useRoadmapExplorer,
} from "@/src/hooks/useRoadmapExplorer";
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
  const explorerRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const [panelPosition, setPanelPosition] = useState({ top: 0, height: 0 });

  if (!activeRoadmap) return null;

  const groupIds = getRoadmapGroupIds(activeRoadmap);
  const allGroupsExpanded =
    groupIds.length > 0 &&
    groupIds.every((groupId) => state.expandedGroupIds.includes(groupId));

  function rememberPanelPosition() {
    const explorer = explorerRef.current;
    if (!explorer) return;

    setPanelPosition({
      top: explorer.scrollTop,
      height: explorer.clientHeight,
    });
  }

  function selectGroup(groupId: string) {
    rememberPanelPosition();
    actions.selectGroup(groupId);
  }

  function selectTopic(groupId: string, topicId: string) {
    rememberPanelPosition();
    actions.selectTopic(groupId, topicId);
  }

  return (
    <div
      ref={explorerRef}
      className="relative h-full min-h-0 overflow-x-hidden overflow-y-auto [scrollbar-gutter:stable]"
    >
      <ExplorerToolbar
        roadmaps={roadmaps}
        activeRoadmapId={state.activeRoadmapId}
        onSelectRoadmap={actions.setRoadmap}
      />
      <RoadmapHeader
        roadmap={activeRoadmap}
        allExpanded={allGroupsExpanded}
        onToggleAll={() =>
          allGroupsExpanded ? actions.collapseAll() : actions.expandAll()
        }
      />

      <div ref={canvasWrapperRef} className="relative bg-background">
        <RoadmapCanvas
          roadmap={activeRoadmap}
          expandedGroupIds={state.expandedGroupIds}
          onToggleGroup={actions.toggleGroup}
          onSelectGroup={selectGroup}
          onSelectTopic={selectTopic}
        />
        <Connectors containerRef={canvasWrapperRef} />
      </div>
      <DetailPanel
        roadmap={activeRoadmap}
        selection={state.selection}
        open={state.selection !== null}
        position={panelPosition}
        portalContainer={explorerRef}
        onClose={actions.closePanel}
        onSelectTopic={selectTopic}
      />
    </div>
  );
}
