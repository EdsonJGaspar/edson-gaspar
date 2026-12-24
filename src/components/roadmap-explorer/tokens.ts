import type { StageAccent } from "@/src/types/roadmap-explorer";

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const subtleTransition =
  "transition-colors duration-(--duration-state-change) ease-state-change";

export const STAGE_ACCENT_CLASSES: Record<StageAccent, string> = {
  primary: "border-primary bg-primary/10 text-primary",
  warning: "border-warning bg-warning/10 text-warning",
  success: "border-success bg-success/10 text-success",
  muted: "border-border bg-muted text-muted-foreground",
};

export const STAGE_CARD_ACCENT_CLASSES: Record<StageAccent, string> = {
  primary: "border-primary/60 text-primary",
  warning: "border-warning/60 text-warning",
  success: "border-success/60 text-success",
  muted: "border-border text-muted-foreground",
};

/** Destaque de texto para o cabeçalho da fase na versão mobile. */
export const STAGE_TEXT_ACCENT_CLASSES: Record<StageAccent, string> = {
  primary: "text-primary",
  warning: "text-warning",
  success: "text-success",
  muted: "text-muted-foreground",
};
