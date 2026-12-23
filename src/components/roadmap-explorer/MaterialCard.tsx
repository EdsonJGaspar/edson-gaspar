import { ExternalLink } from "lucide-react";
import type { Material, MaterialKind } from "@/src/types/roadmap-explorer";
import { cn } from "@/lib/utils";
import { focusRing, subtleTransition } from "./tokens";

interface MaterialCardProps {
  material: Material;
}

const KIND_LABEL: Record<MaterialKind, string> = {
  video: "Vídeo",
  course: "Curso",
  article: "Artigo",
};

export function MaterialCard({ material }: MaterialCardProps) {
  return (
    <a
      href={material.url}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "flex items-center justify-between gap-s-12 rounded-md border border-border bg-card px-s-16 py-s-12",
        focusRing,
        subtleTransition,
        "hover:border-primary",
      )}
    >
      <span className="flex flex-col gap-s-4">
        <span className="font-mono text-small text-foreground">
          {material.title}
        </span>
        <span className="font-mono text-caption uppercase text-primary">
          {KIND_LABEL[material.kind]}
        </span>
      </span>
      <ExternalLink className="size-4 shrink-0 text-primary" aria-hidden="true" />
    </a>
  );
}
