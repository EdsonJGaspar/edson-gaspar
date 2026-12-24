"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

interface ConnectorPaths {
  vertical: string;
  curves: string[];
}

interface ConnectorsProps {
  containerRef: RefObject<HTMLDivElement | null>;
}

const MEASURED_SELECTOR =
  "[data-stage-card], [data-stage-box], [data-topic-card]";

/** Ligações calculadas a partir das posições reais dos cartões e tópicos. */
export function Connectors({ containerRef }: ConnectorsProps) {
  const [paths, setPaths] = useState<ConnectorPaths>({
    vertical: "",
    curves: [],
  });
  const rafRef = useRef<number | null>(null);
  const loopUntilRef = useRef(0);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const base = container.getBoundingClientRect();
    const cards = new Map<string, DOMRect>();

    container
      .querySelectorAll<HTMLElement>("[data-stage-card]")
      .forEach((el) => {
        const id = el.dataset.stageId;
        if (id) cards.set(id, el.getBoundingClientRect());
      });

    const firstCard = cards.values().next().value;
    if (!firstCard) {
      setPaths((prev) =>
        prev.vertical === "" && prev.curves.length === 0
          ? prev
          : { vertical: "", curves: [] },
      );
      return;
    }

    const centerX = firstCard.left - base.left + firstCard.width / 2;
    const vertical = `M ${centerX} 0 L ${centerX} ${base.height}`;
    const curves: string[] = [];

    container
      .querySelectorAll<HTMLElement>("[data-topic-card]")
      .forEach((el) => {
        const stageId = el.dataset.stageId;
        const side = el.dataset.side;
        const card = stageId ? cards.get(stageId) : undefined;
        if (!card || (side !== "left" && side !== "right")) return;

        const topic = el.getBoundingClientRect();
        const startX = (side === "left" ? card.left : card.right) - base.left;
        const startY = card.top - base.top + card.height / 2;
        const endX = (side === "left" ? topic.right : topic.left) - base.left;
        const endY = topic.top - base.top + topic.height / 2;
        const halfDx = (endX - startX) / 2;

        // Pontos de controlo com o mesmo y das extremidades → saída e chegada horizontais.
        curves.push(
          `M ${startX} ${startY} C ${startX + halfDx} ${startY}, ${endX - halfDx} ${endY}, ${endX} ${endY}`,
        );
      });

    setPaths((prev) =>
      prev.vertical === vertical &&
      prev.curves.length === curves.length &&
      prev.curves.every((d, index) => d === curves[index])
        ? prev
        : { vertical, curves },
    );
  }, [containerRef]);

  const scheduleFollow = useCallback(() => {
    loopUntilRef.current = Math.max(loopUntilRef.current, performance.now() + 800);
    if (rafRef.current !== null) return;

    const tick = () => {
      measure();
      if (performance.now() < loopUntilRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [measure]);

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(frame);
  }, [measure]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observed = new Set<Element>();

    const syncObserved = () => {
      const elements = [
        container,
        ...container.querySelectorAll(MEASURED_SELECTOR),
      ];
      for (const el of elements) {
        if (!observed.has(el)) {
          resizeObserver.observe(el);
          observed.add(el);
        }
      }
      for (const el of observed) {
        if (!elements.includes(el)) {
          resizeObserver.unobserve(el);
          observed.delete(el);
        }
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      measure();
      syncObserved();
    });

    const mutationObserver = new MutationObserver(() => {
      syncObserved();
      scheduleFollow();
    });

    syncObserved();
    mutationObserver.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "data-open",
        "data-closed",
        "data-starting-style",
        "data-ending-style",
      ],
    });
    window.addEventListener("resize", measure);

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("resize", measure);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [containerRef, measure, scheduleFollow]);

  return (
    <svg
      data-connectors
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
      fill="none"
    >
      {paths.vertical && (
        <path
          d={paths.vertical}
          className="stroke-border"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      )}
      {paths.curves.map((d, index) => (
        <path
          key={index}
          d={d}
          className="stroke-border"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
