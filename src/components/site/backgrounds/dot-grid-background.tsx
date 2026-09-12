"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useCanvasBackground } from "./use-canvas-interaction";

export interface DotGridBackgroundProps {
  className?: string;
  dotSize?: number;
  gap?: number;
  proximity?: number;
}

export type DotGridProps = DotGridBackgroundProps;

export function DotGridBackground({
  className,
  dotSize = 1.5,
  gap = 28,
  proximity = 140,
}: DotGridBackgroundProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const { resolvedTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  // Mouse coordinates (interpolated for silky smooth interaction)
  const mouseRef = React.useRef({ x: -1000, y: -1000 });
  const targetMouseRef = React.useRef({ x: -1000, y: -1000 });

  useCanvasBackground({
    canvasRef,
    containerRef,
    dependencies: [gap, dotSize, proximity, isDark],
    onMouseMove: (e, rect) => {
      targetMouseRef.current.x = e.clientX - rect.left;
      targetMouseRef.current.y = e.clientY - rect.top;
    },
    onMouseLeave: () => {
      targetMouseRef.current.x = -1000;
      targetMouseRef.current.y = -1000;
    },
    onDraw: ({ ctx, width, height }) => {
      const baseAlpha = isDark ? 0.08 : 0.09;
      const mouse = mouseRef.current;
      const targetMouse = targetMouseRef.current;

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
          ctx.fillStyle = isDark ? `rgba(253, 252, 248, ${alpha})` : `rgba(16, 16, 16, ${alpha})`;
          ctx.fill();
        }
      }
    },
  });

  return (
    <div
      ref={containerRef}
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{
        maskImage: "radial-gradient(ellipse 75% 65% at 50% 12%, black 35%, transparent 85%)",
        WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 50% 12%, black 35%, transparent 85%)",
      }}>
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}

export const DotGrid = DotGridBackground;
