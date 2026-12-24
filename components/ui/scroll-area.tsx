"use client"

import * as React from "react"
import { useEffect, useRef } from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { cn } from "cn"

function ScrollArea({
  className,
  viewportClassName,
  children,
  ...props
}: ScrollAreaPrimitive.Root.Props & {
  viewportClassName?: string
}) {
  const internalViewportRef = useRef<HTMLDivElement | null>(null)

  // O Base UI só recalcula o overflow quando o viewport muda de tamanho;
  // conteúdo que cresce ou encolhe (collapsibles, troca de roadmap) exige reavaliar.
  useEffect(() => {
    const viewport = internalViewportRef.current
    if (!viewport) return

    let followTimeout: ReturnType<typeof setTimeout> | undefined
    const recompute = () => viewport.dispatchEvent(new Event("scroll"))
    const observer = new MutationObserver((mutations) => {
      if (
        mutations.every(
          (mutation) =>
            mutation.target === viewport && mutation.type === "attributes",
        )
      ) {
        return
      }
      recompute()
      clearTimeout(followTimeout)
      followTimeout = setTimeout(recompute, 300)
    })

    observer.observe(viewport, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "style",
        "data-open",
        "data-closed",
        "data-starting-style",
        "data-ending-style",
      ],
    })

    return () => {
      observer.disconnect()
      clearTimeout(followTimeout)
    }
  }, [])

  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        ref={internalViewportRef}
        data-slot="scroll-area-viewport"
        className={cn(
          "size-full rounded-[inherit] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1",
          viewportClassName,
        )}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "group/scrollbar flex touch-none select-none bg-transparent p-0",
        "data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:mx-0.5 data-[orientation=horizontal]:mb-0.5",
        "data-[orientation=vertical]:w-1.5 data-[orientation=vertical]:my-0.5 data-[orientation=vertical]:me-0.5",
        className,
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className={cn(
          "relative flex-1 rounded-full bg-border transition-colors duration-(--duration-state-change) ease-state-change",
          "group-data-[hovering]/scrollbar:bg-muted-foreground/40 group-data-[scrolling]/scrollbar:bg-muted-foreground/40",
        )}
      />
    </ScrollAreaPrimitive.Scrollbar>
  )
}

export { ScrollArea, ScrollBar }
