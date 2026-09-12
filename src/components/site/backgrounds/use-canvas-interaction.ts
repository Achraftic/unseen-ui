import * as React from "react";

export interface CanvasDrawContext {
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
  dpr: number;
  isVisible: boolean;
  prefersReducedMotion: boolean;
}

export interface UseCanvasBackgroundOptions {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  onDraw: (context: CanvasDrawContext) => void;
  onMouseMove?: (e: MouseEvent, canvasRect: DOMRect) => void;
  onMouseLeave?: () => void;
  onResize?: (width: number, height: number, dpr: number) => void;
  dependencies?: React.DependencyList;
}

/**
 * Custom hook to manage HTML5 Canvas lifecycle, DPR scaling, ResizeObserver,
 * offscreen IntersectionObserver, and mouse events for ambient background animations.
 */
export function useCanvasBackground({
  canvasRef,
  containerRef,
  onDraw,
  onMouseMove,
  onMouseLeave,
  onResize,
  dependencies = [],
}: UseCanvasBackgroundOptions) {
  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      onResize?.(rect.width, rect.height, dpr);
    };

    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(container);

    const handleMouseMove = (e: MouseEvent) => {
      if (!onMouseMove) return;
      const rect = canvas.getBoundingClientRect();
      onMouseMove(e, rect);
    };

    const handleMouseLeave = () => {
      onMouseLeave?.();
    };

    if (onMouseMove) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }
    if (onMouseLeave) {
      document.addEventListener("mouseleave", handleMouseLeave);
    }

    const render = () => {
      if (isVisible) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = canvas.width / dpr;
        const height = canvas.height / dpr;

        onDraw({
          ctx,
          canvas,
          width,
          height,
          dpr,
          isVisible,
          prefersReducedMotion,
        });
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (onMouseMove) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
      if (onMouseLeave) {
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvasRef, containerRef, ...dependencies]);
}
