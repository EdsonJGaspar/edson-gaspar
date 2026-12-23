"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "@/lib/utils";

type SheetProps = Omit<
  DialogPrimitive.Root.Props,
  "disablePointerDismissal" | "modal"
>;

type SheetContentProps = DialogPrimitive.Popup.Props & {
  container?: DialogPrimitive.Portal.Props["container"];
};

function Sheet(props: SheetProps) {
  return (
    <DialogPrimitive.Root
      modal={false}
      disablePointerDismissal
      {...props}
    />
  );
}

function SheetContent({
  className,
  container,
  ...props
}: SheetContentProps) {
  return (
    <DialogPrimitive.Portal container={container}>
      <DialogPrimitive.Popup
        data-slot="sheet-content"
        className={cn(
          "absolute right-0 top-0 z-50 flex w-full flex-col overflow-hidden border-l border-border bg-background text-foreground outline-none transition-transform duration-(--duration-surface-enter) ease-surface-enter data-[closed]:invisible data-[closed]:pointer-events-none data-[closed]:translate-x-full data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full [&[hidden]:not([hidden='until-found'])]:hidden sm:w-[23.75rem]",
          className,
        )}
        {...props}
      />
    </DialogPrimitive.Portal>
  );
}

function SheetTitle({
  className,
  ...props
}: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="sheet-title"
      className={cn("font-mono text-caption uppercase tracking-wider text-primary", className)}
      {...props}
    />
  );
}

function SheetClose({
  className,
  ...props
}: DialogPrimitive.Close.Props) {
  return (
    <DialogPrimitive.Close
      data-slot="sheet-close"
      className={cn(
        "inline-flex size-s-32 items-center justify-center rounded-sm border border-border bg-card text-muted-foreground outline-none transition-colors duration-(--duration-state-change) ease-state-change hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      {...props}
    />
  );
}

export { Sheet, SheetClose, SheetContent, SheetTitle };
