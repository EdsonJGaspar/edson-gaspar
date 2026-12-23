"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { Roadmap } from "@/src/types/roadmap-explorer";
import type { ExplorerSelection } from "@/src/hooks/useRoadmapExplorer";
import { cn } from "@/lib/utils";
import { GroupView } from "./GroupView";
import { TopicView } from "./TopicView";
import { focusRing, subtleTransition } from "./tokens";

interface DetailPanelProps {
  roadmap: Roadmap;
  selection: ExplorerSelection;
  onClose: () => void;
  onSelectTopic: (groupId: string, topicId: string) => void;
}

export function DetailPanel({
  roadmap,
  selection,
  onClose,
  onSelectTopic,
}: DetailPanelProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const group = roadmap.stages
    .flatMap((stage) => stage.groups)
    .find((item) => item.id === selection.groupId);
  const topic = group?.topics.find((item) => item.id === selection.topicId);

  return (
    <aside
      role="dialog"
      aria-label="Detalhes do roadmap"
      className="flex w-full max-w-95 shrink-0 flex-col border-l border-border bg-background"
    >
      <div className="flex items-center justify-between border-b border-border px-s-16 py-s-12">
        <span className="font-mono text-caption uppercase tracking-wider text-primary">
          Detalhes
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar painel de detalhes"
          className={cn(
            "inline-flex size-s-32 items-center justify-center rounded-sm border border-border bg-card text-muted-foreground",
            focusRing,
            subtleTransition,
            "hover:border-primary hover:text-primary",
          )}
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-s-16 py-s-16">
        {!group ? (
          <p className="font-mono text-caption text-muted-foreground">
            Selecione um grupo para ver os detalhes.
          </p>
        ) : topic ? (
          <TopicView group={group} topic={topic} />
        ) : (
          <GroupView group={group} onSelectTopic={onSelectTopic} />
        )}
      </div>
    </aside>
  );
}
