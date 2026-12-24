"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationControls,
  useIsomorphicLayoutEffect,
  useReducedMotion,
  type Transition,
} from "motion/react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface SegmentedTabOption {
  value: string;
  label: string;
  "aria-controls"?: string;
}

export interface SegmentedTabsProps {
  /** Duas ou mais opções; a primeira fica ativa por defeito. */
  options: SegmentedTabOption[];
  defaultValue?: string;
  /** Valor controlado (opcional). */
  value?: string;
  onValueChange?: (value: string) => void;
  "aria-label"?: string;
  className?: string;
}

interface PillBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * ζ ≈ 0,514 → ~15% de overshoot; pico ≈ 0,3 s; estabilização ≈ 0,6 s.
 */
const PILL_TRANSITION: Transition = {
  type: "spring",
  stiffness: 150,
  damping: 12.6,
  mass: 1,
};

const PILL_CLASS = "pointer-events-none absolute z-0 rounded-sm bg-primary";

export function SegmentedTabs({
  options,
  defaultValue,
  value,
  onValueChange,
  "aria-label": ariaLabel = "Opções",
  className,
}: SegmentedTabsProps) {
  const prefersReducedMotion = useReducedMotion();
  const tabsListRef = useRef<HTMLDivElement>(null);
  const pillAnimation = useAnimationControls();
  const previousActiveValue = useRef<string | undefined>(undefined);
  const previousPillBounds = useRef<PillBounds | undefined>(undefined);

  const [internalValue, setInternalValue] = useState(
    value ?? defaultValue ?? options[0]?.value ?? "",
  );
  const activeValue = value ?? internalValue;

  function handleValueChange(nextValue: string) {
    if (value === undefined) setInternalValue(nextValue);
    onValueChange?.(nextValue);
  }

  const syncPill = useCallback(() => {
    const tabsList = tabsListRef.current;
    const activeTrigger = tabsList
      ? Array.from(
          tabsList.querySelectorAll<HTMLElement>("[data-segmented-tab]"),
        ).find((trigger) => trigger.dataset.segmentedTab === activeValue)
      : undefined;

    if (!activeTrigger) return;

    const nextBounds = {
      left: activeTrigger.offsetLeft,
      top: activeTrigger.offsetTop,
      width: activeTrigger.offsetWidth,
      height: activeTrigger.offsetHeight,
    };
    const valueChanged = previousActiveValue.current !== activeValue;
    const previousBounds = previousPillBounds.current;
    const boundsChanged =
      !previousBounds ||
      nextBounds.left !== previousBounds.left ||
      nextBounds.top !== previousBounds.top ||
      nextBounds.width !== previousBounds.width ||
      nextBounds.height !== previousBounds.height;

    if (prefersReducedMotion || previousActiveValue.current === undefined) {
      pillAnimation.set(nextBounds);
    } else if (valueChanged) {
      void pillAnimation.start(nextBounds, PILL_TRANSITION);
    } else if (boundsChanged) {
      pillAnimation.set(nextBounds);
    }

    previousActiveValue.current = activeValue;
    previousPillBounds.current = nextBounds;
  }, [activeValue, pillAnimation, prefersReducedMotion]);

  useIsomorphicLayoutEffect(() => {
    syncPill();
  }, [syncPill]);

  useEffect(() => {
    const tabsList = tabsListRef.current;
    if (!tabsList) return;

    const observer = new ResizeObserver(syncPill);
    observer.observe(tabsList);
    return () => observer.disconnect();
  }, [syncPill]);

  if (options.length === 0) return null;

  return (
    <Tabs
      value={activeValue}
      onValueChange={handleValueChange}
      className={cn("w-fit items-start cursor-pointer", className)}
    >
      <TabsList
        ref={tabsListRef}
        aria-label={ariaLabel}
        className="relative h-auto gap-s-4 overflow-visible rounded-sm border border-border bg-card p-s-4 group-data-horizontal/tabs:h-auto"
      >
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={pillAnimation}
          style={{ left: 0, top: 0, width: 0, height: 0 }}
          className={PILL_CLASS}
        />
        {options.map((option) => {
          const isActive = option.value === activeValue;

          return (
            <TabsTrigger
              key={option.value}
              value={option.value}
              aria-controls={option["aria-controls"]}
              data-segmented-tab={option.value}
              className={cn(
                "group/trigger relative z-10 h-s-32 flex-none rounded-sm border-0 px-s-16 py-0 font-mono text-small shadow-none after:hidden",
                "hover:text-foreground focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                "data-active:bg-transparent dark:data-active:bg-transparent dark:hover:text-foreground cursor-pointer",
              )}
            >
              <span
                className={cn(
                  "relative z-10 font-medium transition-colors duration-(--duration-surface-enter) ease-state-change motion-reduce:transition-none",
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground group-hover/trigger:text-foreground",
                )}
              >
                {option.label}
              </span>
            </TabsTrigger>
          );
        })}
      </TabsList>
    </Tabs>
  );
}
