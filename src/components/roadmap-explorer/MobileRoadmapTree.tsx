"use client";

import { ChevronRight } from "lucide-react";
import type { Roadmap } from "@/src/types/roadmap-explorer";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { focusRing, STAGE_TEXT_ACCENT_CLASSES, subtleTransition } from "./tokens";

interface MobileRoadmapTreeProps {
  roadmap: Roadmap;
  expandedGroupIds: string[];
  onToggleGroup: (groupId: string) => void;
  onSelectGroup: (groupId: string) => void;
  onSelectTopic: (groupId: string, topicId: string) => void;
}

/** Versão mobile: uma coluna, linha discreta de sequência e o conteúdo em primeiro plano. */
export function MobileRoadmapTree({
  roadmap,
  expandedGroupIds,
  onToggleGroup,
  onSelectGroup,
  onSelectTopic,
}: MobileRoadmapTreeProps) {
  return (
    <div id="roadmap-tree" className="pb-s-48 pt-s-16 sm:hidden">
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-s-12 w-px bg-border/60"
        />

        <div className="flex flex-col gap-s-32">
          {roadmap.stages.map((stage) => {
            const accent = STAGE_TEXT_ACCENT_CLASSES[stage.accent];

            return (
              <section
                key={stage.id}
                aria-labelledby={`mobile-stage-${stage.id}`}
                className="relative"
              >
                <div className="sticky top-[var(--header-height)] z-20 -mx-s-16 bg-background">
                  <div
                    className={cn(
                      "relative mx-s-16 flex items-center gap-s-12 py-s-8",
                      accent,
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-s-12 w-px bg-border/60"
                    />
                    <span
                      aria-hidden="true"
                      className="relative z-10 inline-flex w-s-24 shrink-0 justify-center bg-background px-s-4 font-mono text-caption"
                    >
                      {String(stage.order).padStart(2, "0")}
                    </span>
                    <h3
                      id={`mobile-stage-${stage.id}`}
                      className="min-w-0 break-words font-body text-[18px] font-semibold leading-[1.4]"
                    >
                      {stage.title}
                    </h3>
                  </div>
                </div>

                <div className="pl-s-36">
                  <p className="text-pretty font-body text-[15px] leading-[1.5] text-muted-foreground">
                    {stage.introduction}
                  </p>

                  <ul className="mt-s-16 border-t border-border/60">
                    {stage.groups.map((group) => {
                      const expanded = expandedGroupIds.includes(group.id);
                      const count = group.topics.length;

                      return (
                        <li
                          key={group.id}
                          className="border-b border-border/60"
                        >
                          <Collapsible
                            open={expanded}
                            onOpenChange={(nextOpen) => {
                              if (nextOpen !== expanded) onToggleGroup(group.id);
                            }}
                          >
                            <div className="flex items-stretch">
                              <button
                                type="button"
                                onClick={() => onSelectGroup(group.id)}
                                className={cn(
                                  "flex min-h-s-44 min-w-0 flex-1 items-center justify-between gap-s-8 py-s-8 text-left",
                                  focusRing,
                                  subtleTransition,
                                  "hover:text-primary",
                                )}
                              >
                                <span className="min-w-0 break-words font-body text-[16px] font-medium leading-[1.5] text-foreground">
                                  {group.title}
                                </span>
                                <span className="shrink-0 font-body text-[14px] leading-[1.5] text-muted-foreground">
                                  <span className="font-mono text-caption">
                                    {count}
                                  </span>{" "}
                                  {count === 1 ? "tópico" : "tópicos"}
                                </span>
                              </button>
                              <CollapsibleTrigger
                                aria-label={`${expanded ? "Recolher" : "Expandir"} subtópicos de ${group.title}`}
                                className={cn(
                                  "inline-flex min-h-s-44 min-w-s-44 shrink-0 items-center justify-center text-primary",
                                  focusRing,
                                  subtleTransition,
                                )}
                              >
                                <ChevronRight
                                  aria-hidden="true"
                                  className={cn(
                                    "size-4 transition-transform duration-(--duration-state-change) ease-state-change motion-reduce:transition-none",
                                    expanded && "rotate-90",
                                  )}
                                />
                              </CollapsibleTrigger>
                            </div>

                            <CollapsibleContent className="duration-(--duration-surface-enter) ease-surface-enter">
                              {count === 0 ? (
                                <p className="pb-s-12 font-body text-[14px] leading-[1.5] text-muted-foreground">
                                  Sem subtópicos neste tópico.
                                </p>
                              ) : (
                                <ul className="pb-s-8">
                                  {group.topics.map((topic) => (
                                    <li key={topic.id}>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onSelectTopic(group.id, topic.id)
                                        }
                                        className={cn(
                                          "flex min-h-s-44 w-full items-center py-s-8 text-left font-body text-[15px] leading-[1.5] text-muted-foreground break-words",
                                          focusRing,
                                          subtleTransition,
                                          "hover:text-foreground",
                                        )}
                                      >
                                        {topic.title}
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </CollapsibleContent>
                          </Collapsible>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
