"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";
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

/**
 * ζ ≈ 0,514 → ~15% de overshoot; pico ≈ 0,3 s; estabilização ≈ 0,6 s.
 */
const PILL_TRANSITION: Transition = {
  type: "spring",
  stiffness: 150,
  damping: 12.6,
  mass: 1,
};

const PILL_CLASS =
  "pointer-events-none absolute inset-0 z-0 rounded-sm bg-primary";
const PILL_LAYOUT_OPTIONS = { crossfade: false } as const;

export function SegmentedTabs({
  options,
  defaultValue,
  value,
  onValueChange,
  "aria-label": ariaLabel = "Opções",
  className,
}: SegmentedTabsProps) {
  const rawId = useId();
  const pillLayoutId = `segmented-tabs-pill-${rawId}`;
  const prefersReducedMotion = useReducedMotion();

  const [internalValue, setInternalValue] = useState(
    value ?? defaultValue ?? options[0]?.value ?? "",
  );
  const activeValue = value ?? internalValue;

  function handleValueChange(nextValue: string) {
    if (value === undefined) setInternalValue(nextValue);
    onValueChange?.(nextValue);
  }

  if (options.length === 0) return null;

  return (
    <Tabs
      value={activeValue}
      onValueChange={handleValueChange}
      className={cn("w-fit items-start", className)}
    >
      <TabsList
        aria-label={ariaLabel}
        className="h-auto gap-s-4 rounded-sm border border-border bg-card p-s-4 group-data-horizontal/tabs:h-auto"
      >
        {options.map((option) => {
          const isActive = option.value === activeValue;

          return (
            <TabsTrigger
              key={option.value}
              value={option.value}
              aria-controls={option["aria-controls"]}
              className={cn(
                "group/trigger relative h-s-32 flex-none rounded-sm border-0 px-s-16 py-0 font-mono text-small shadow-none after:hidden",
                "hover:text-foreground focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                "data-active:bg-transparent dark:data-active:bg-transparent dark:hover:text-foreground",
              )}
            >
              {isActive &&
                (prefersReducedMotion ? (
                  <span aria-hidden="true" className={PILL_CLASS} />
                ) : (
                  <motion.span
                    aria-hidden="true"
                    layoutId={pillLayoutId}
                    {...PILL_LAYOUT_OPTIONS}
                    transition={PILL_TRANSITION}
                    className={PILL_CLASS}
                  />
                ))}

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
