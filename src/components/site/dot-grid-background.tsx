"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export interface DotGridProps {
  dotSize?: number;
  gap?: number;
  proximity?: number;
  className?: string;
}

export function DotGrid({
  dotSize = 2,
  gap = 24,
  proximity = 140,
  className,
}: DotGridProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const { resolvedTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Mouse coordinates (interpolated for silky smooth interaction)
    const mouse = { x: -1000, y: -1000 };
    const targetMouse = { x: -1000, y: -1000 };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(container);

    // Pause when off-screen
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(container);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouse.x = e.clientX - rect.left;
      targetMouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      targetMouse.x = -1000;
      targetMouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    const baseAlpha = isDark ? 0.08 : 0.09;

    const draw = () => {
      const width = canvas.width / Math.min(window.devicePixelRatio || 1, 2);
      const height = canvas.height / Math.min(window.devicePixelRatio || 1, 2);

      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation
      mouse.x += (targetMouse.x - mouse.x) * 0.15;
      mouse.y += (targetMouse.y - mouse.y) * 0.15;

      const cols = Math.floor(width / gap);
      const rows = Math.floor(height / gap);
      const startX = (width - (cols - 1) * gap) / 2;
      const startY = (height - (rows - 1) * gap) / 2;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const x = startX + c * gap;
          const y = startY + r * gap;

          let scale = 1;
          let alpha = baseAlpha;

          if (mouse.x >= 0 && mouse.y >= 0) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.hypot(dx, dy);

            if (dist < proximity) {
              // Cosine easing for smooth falloff
              const factor = Math.cos((dist / proximity) * (Math.PI / 2));
              scale = 1 + factor * 1.6;
              alpha = baseAlpha + factor * (isDark ? 0.55 : 0.45);
            }
          }

          ctx.beginPath();
          ctx.arc(x, y, (dotSize * scale) / 2, 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(253, 252, 248, ${alpha})`
            : `rgba(16, 16, 16, ${alpha})`;
          ctx.fill();
        }
      }
    };

    const animate = () => {
      if (isVisible && !prefersReducedMotion) {
        draw();
      } else if (prefersReducedMotion) {
        draw();
        return;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [gap, dotSize, proximity, isDark]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      style={{
        maskImage:
          "radial-gradient(ellipse 75% 65% at 50% 12%, black 35%, transparent 85%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 75% 65% at 50% 12%, black 35%, transparent 85%)",
      }}
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}
