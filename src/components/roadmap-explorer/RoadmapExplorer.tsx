"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import type { Roadmap } from "@/src/types/roadmap-explorer";
import {
  getRoadmapGroupIds,
  useRoadmapExplorer,
} from "@/src/hooks/useRoadmapExplorer";
import { Connectors } from "./Connectors";
import { DetailPanel } from "./DetailPanel";
import { ExplorerToolbar } from "./ExplorerToolbar";
import { MobileDetailSheet } from "./MobileDetailSheet";
import { MobileRoadmapTree } from "./MobileRoadmapTree";
import { RoadmapCanvas } from "./RoadmapCanvas";
import { RoadmapHeader } from "./RoadmapHeader";

export interface RoadmapExplorerProps {
  roadmaps: Roadmap[];
}

function subscribeToDesktop(onChange: () => void) {
  const query = window.matchMedia("(min-width: 640px)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getDesktopSnapshot() {
  return window.matchMedia("(min-width: 640px)").matches;
}

export function RoadmapExplorer({ roadmaps }: RoadmapExplorerProps) {
  const { state, actions, activeRoadmap } = useRoadmapExplorer(roadmaps);
  const explorerRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const [panelPosition, setPanelPosition] = useState({ top: 0, height: 0 });
  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    () => true,
  );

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

  const canvasProps = {
    roadmap: activeRoadmap,
    expandedGroupIds: state.expandedGroupIds,
    onToggleGroup: actions.toggleGroup,
    onSelectGroup: selectGroup,
    onSelectTopic: selectTopic,
  };

  return (
    <div
      ref={explorerRef}
      className="relative h-full min-h-0 sm:overflow-x-hidden sm:overflow-y-auto sm:[scrollbar-gutter:stable]"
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

      <div
        ref={canvasWrapperRef}
        id="roadmap-canvas"
        role="tabpanel"
        aria-labelledby={`roadmap-tab-${activeRoadmap.id}`}
        tabIndex={0}
        className="relative bg-background"
      >
        <div className="hidden sm:block">
          <RoadmapCanvas {...canvasProps} />
          <Connectors containerRef={canvasWrapperRef} />
        </div>
        <MobileRoadmapTree {...canvasProps} />
      </div>

      {isDesktop ? (
        <DetailPanel
          roadmap={activeRoadmap}
          selection={state.selection}
          open={state.selection !== null}
          position={panelPosition}
          portalContainer={explorerRef}
          onClose={actions.closePanel}
          onSelectTopic={selectTopic}
        />
      ) : (
        <MobileDetailSheet
          roadmap={activeRoadmap}
          selection={state.selection}
          open={state.selection !== null}
          onClose={actions.closePanel}
          onSelectTopic={selectTopic}
        />
      )}
    </div>
  );
}
