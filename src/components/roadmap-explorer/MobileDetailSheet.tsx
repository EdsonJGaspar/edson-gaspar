"use client";

import { X } from "lucide-react";
import type { Roadmap } from "@/src/types/roadmap-explorer";
import type { ExplorerSelection } from "@/src/hooks/useRoadmapExplorer";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetBackdrop,
  SheetClose,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { GroupView } from "./GroupView";
import { TopicView } from "./TopicView";

interface MobileDetailSheetProps {
  roadmap: Roadmap;
  selection: ExplorerSelection | null;
  open: boolean;
  onClose: () => void;
  onSelectTopic: (groupId: string, topicId: string) => void;
}

/** Detalhes do tópico num Sheet que sobe de baixo no mobile. */
export function MobileDetailSheet({
  roadmap,
  selection,
  open,
  onClose,
  onSelectTopic,
}: MobileDetailSheetProps) {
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
      modal
      disablePointerDismissal={false}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <SheetBackdrop />
      <SheetContent side="bottom" aria-label="Detalhes do roadmap">
        <div className="flex items-center justify-between gap-s-12 border-b border-border px-s-16 py-s-8">
          <SheetTitle className="font-body text-[16px] font-medium leading-[1.5] normal-case tracking-normal text-foreground">
            Detalhes
          </SheetTitle>
          <SheetClose
            aria-label="Fechar painel de detalhes"
            className="inline-flex size-s-44 shrink-0"
          >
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
