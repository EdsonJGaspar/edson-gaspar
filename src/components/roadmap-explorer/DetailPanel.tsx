"use client";

import { X } from "lucide-react";
import type { RefObject } from "react";
import type { Roadmap } from "@/src/types/roadmap-explorer";
import type { ExplorerSelection } from "@/src/hooks/useRoadmapExplorer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { GroupView } from "./GroupView";
import { TopicView } from "./TopicView";

interface DetailPanelProps {
  roadmap: Roadmap;
  selection: ExplorerSelection | null;
  open: boolean;
  position: { top: number; height: number };
  portalContainer: RefObject<HTMLDivElement | null>;
  onClose: () => void;
  onSelectTopic: (groupId: string, topicId: string) => void;
}

export function DetailPanel({
  roadmap,
  selection,
  open,
  position,
  portalContainer,
  onClose,
  onSelectTopic,
}: DetailPanelProps) {
  const group = selection
    ? roadmap.stages
        .flatMap((stage) => stage.groups)
        .find((item) => item.id === selection.groupId)
    : undefined;
  const topic = selection
    ? group?.topics.find((item) => item.id === selection.topicId)
    : undefined;

  return (
    <Sheet
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <SheetContent
        aria-label="Detalhes do roadmap"
        container={portalContainer}
        style={{ top: position.top, height: position.height }}
      >
        <div className="flex items-center justify-between border-b border-border px-s-16 py-s-12">
          <SheetTitle>Detalhes</SheetTitle>
          <SheetClose aria-label="Fechar painel de detalhes">
            <X className="size-4" aria-hidden="true" />
          </SheetClose>
        </div>

        <ScrollArea className="min-h-0 flex-1">
          <div className="px-s-16 py-s-16">
            {group &&
              (topic ? (
                <TopicView group={group} topic={topic} />
              ) : (
                <GroupView group={group} onSelectTopic={onSelectTopic} />
              ))}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
