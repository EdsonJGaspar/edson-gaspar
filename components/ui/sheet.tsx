"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "@/lib/utils";

type SheetProps = DialogPrimitive.Root.Props;

type SheetContentProps = DialogPrimitive.Popup.Props & {
  container?: DialogPrimitive.Portal.Props["container"];
  side?: "right" | "bottom";
};

const SHEET_SIDE_CLASSES = {
  right:
    "absolute right-0 top-0 z-50 flex w-full flex-col overflow-hidden border-l border-border bg-background text-foreground outline-none transition-transform duration-(--duration-surface-enter) ease-surface-enter data-[closed]:invisible data-[closed]:pointer-events-none data-[closed]:translate-x-full data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full [&[hidden]:not([hidden='until-found'])]:hidden sm:w-[23.75rem]",
  bottom:
    "fixed inset-x-0 bottom-0 z-50 flex max-h-[85svh] w-full flex-col overflow-hidden rounded-t-md border-t border-border bg-background text-foreground outline-none transition-transform duration-(--duration-surface-enter) ease-surface-enter data-[closed]:invisible data-[closed]:pointer-events-none data-[closed]:translate-y-full data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full [&[hidden]:not([hidden='until-found'])]:hidden sm:hidden",
} as const;

function Sheet(props: SheetProps) {
  return (
    <DialogPrimitive.Root
      modal={false}
      disablePointerDismissal
      {...props}
    />
  );
}

function SheetBackdrop({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="sheet-backdrop"
      className={cn(
        "fixed inset-0 z-40 bg-background/70 transition-opacity duration-(--duration-surface-enter) ease-surface-enter data-[closed]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 sm:hidden",
        className,
      )}
      {...props}
    />
  );
}

function SheetContent({
  className,
  container,
  side = "right",
  ...props
}: SheetContentProps) {
  return (
    <DialogPrimitive.Portal container={container}>
      <DialogPrimitive.Popup
        data-slot="sheet-content"
        className={cn(SHEET_SIDE_CLASSES[side], className)}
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

export { Sheet, SheetBackdrop, SheetClose, SheetContent, SheetTitle };
