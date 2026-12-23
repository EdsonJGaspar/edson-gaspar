import { cn } from "@/lib/utils";

export const NOTICE_MESSAGE =
  "O conteúdo nesta página é 100% gratuito e vai continuar assim. Respeite apenas a autoria intelectual.";

interface NoticeBarProps {
  className?: string;
}

export function NoticeBar({ className }: NoticeBarProps) {
  return (
    <div
      className={cn(
        "w-full border-b border-border bg-muted px-s-16 py-s-8 text-center font-small text-caption text-muted-foreground",
        className,
      )}
    >
      {NOTICE_MESSAGE}
    </div>
  );
}
