"use client";

import { useMemo, useReducer } from "react";
import type { Roadmap } from "@/src/types/roadmap-explorer";

export interface ExplorerSelection {
  groupId: string;
  topicId?: string;
}

export interface RoadmapExplorerState {
  activeRoadmapId: string;
  expandedGroupIds: string[];
  selection: ExplorerSelection | null;
  isFullscreen: boolean;
}

export type RoadmapExplorerAction =
  | { type: "setRoadmap"; roadmapId: string; groupIds: string[] }
  | { type: "toggleGroup"; groupId: string }
  | { type: "expandAll"; groupIds: string[] }
  | { type: "collapseAll" }
  | { type: "selectGroup"; groupId: string }
  | { type: "selectTopic"; groupId: string; topicId: string }
  | { type: "closePanel" }
  | { type: "toggleFullscreen" };

export function getRoadmapGroupIds(roadmap?: Roadmap): string[] {
  if (!roadmap) return [];
  return roadmap.stages.flatMap((stage) => stage.groups.map((group) => group.id));
}

export function createInitialState(roadmaps: Roadmap[]): RoadmapExplorerState {
  const first = roadmaps[0];
  return {
    activeRoadmapId: first?.id ?? "",
    expandedGroupIds: getRoadmapGroupIds(first),
    selection: null,
    isFullscreen: false,
  };
}

export function roadmapExplorerReducer(
  state: RoadmapExplorerState,
  action: RoadmapExplorerAction,
): RoadmapExplorerState {
  switch (action.type) {
    case "setRoadmap":
      return {
        ...state,
        activeRoadmapId: action.roadmapId,
        expandedGroupIds: [...new Set(action.groupIds)],
        selection: null,
        isFullscreen: false,
      };
    case "toggleGroup": {
      const expanded = state.expandedGroupIds.includes(action.groupId);
      return {
        ...state,
        expandedGroupIds: expanded
          ? state.expandedGroupIds.filter((id) => id !== action.groupId)
          : [...state.expandedGroupIds, action.groupId],
      };
    }
    case "expandAll":
      return {
        ...state,
        expandedGroupIds: [...new Set(action.groupIds)],
      };
    case "collapseAll":
      return {
        ...state,
        expandedGroupIds: [],
      };
    case "selectGroup":
      return {
        ...state,
        selection: { groupId: action.groupId },
      };
    case "selectTopic":
      return {
        ...state,
        expandedGroupIds: state.expandedGroupIds.includes(action.groupId)
          ? state.expandedGroupIds
          : [...state.expandedGroupIds, action.groupId],
        selection: { groupId: action.groupId, topicId: action.topicId },
      };
    case "closePanel":
      return {
        ...state,
        selection: null,
      };
    case "toggleFullscreen":
      return {
        ...state,
        isFullscreen: !state.isFullscreen,
      };
  }
}

export function useRoadmapExplorer(roadmaps: Roadmap[]) {
  const [state, dispatch] = useReducer(
    roadmapExplorerReducer,
    roadmaps,
    createInitialState,
  );

  const activeRoadmap =
    roadmaps.find((roadmap) => roadmap.id === state.activeRoadmapId) ??
    roadmaps[0];
  const groupIds = useMemo(() => getRoadmapGroupIds(activeRoadmap), [activeRoadmap]);

  const actions = useMemo(
    () => ({
      setRoadmap: (roadmapId: string) => {
        const roadmap = roadmaps.find((item) => item.id === roadmapId);
        dispatch({
          type: "setRoadmap",
          roadmapId,
          groupIds: getRoadmapGroupIds(roadmap),
        });
      },
      toggleGroup: (groupId: string) =>
        dispatch({ type: "toggleGroup", groupId }),
      expandAll: () => dispatch({ type: "expandAll", groupIds }),
      collapseAll: () => dispatch({ type: "collapseAll" }),
      selectGroup: (groupId: string) =>
        dispatch({ type: "selectGroup", groupId }),
      selectTopic: (groupId: string, topicId: string) =>
        dispatch({ type: "selectTopic", groupId, topicId }),
      closePanel: () => dispatch({ type: "closePanel" }),
      toggleFullscreen: () => dispatch({ type: "toggleFullscreen" }),
    }),
    [roadmaps, groupIds],
  );

  return { state, dispatch, actions, activeRoadmap };
}
