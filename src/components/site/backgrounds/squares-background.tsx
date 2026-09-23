"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useCanvasBackground } from "./use-canvas-interaction";

export interface SquaresProps {
  direction?: "diagonal" | "up" | "right" | "down" | "left";
  speed?: number;
  squareSize?: number;
  className?: string;
}

export function Squares({
  direction = "right",
  speed = 0.5,
  squareSize = 48,
  className,
}: SquaresProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const { resolvedTheme } = useTheme();

  // Color scheme adapted to UnseenUI's warm editorial OKLCH palette
  const isDark = resolvedTheme === "dark";
  const borderColor = isDark ? "rgba(253, 252, 248, 0.06)" : "rgba(16, 16, 16, 0.05)";
  const hoverFillColor = isDark ? "rgba(253, 252, 248, 0.04)" : "rgba(16, 16, 16, 0.03)";

  // Grid animation offsets
  const gridOffsetRef = React.useRef({ x: 0, y: 0 });
  const hoveredSquareRef = React.useRef({ x: -1, y: -1 });

  useCanvasBackground({
    canvasRef,
    containerRef,
    dependencies: [direction, speed, squareSize, borderColor, hoverFillColor],
    onMouseMove: (e, rect) => {
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const gridOffset = gridOffsetRef.current;

      const adjustedX = mouseX - (gridOffset.x % squareSize);
      const adjustedY = mouseY - (gridOffset.y % squareSize);

      hoveredSquareRef.current.x = Math.floor(adjustedX / squareSize);
      hoveredSquareRef.current.y = Math.floor(adjustedY / squareSize);
    },
    onMouseLeave: () => {
      hoveredSquareRef.current.x = -1;
      hoveredSquareRef.current.y = -1;
    },
    onDraw: ({ ctx, width, height, prefersReducedMotion }) => {
      const gridOffset = gridOffsetRef.current;
      const hoveredSquare = hoveredSquareRef.current;

      if (!prefersReducedMotion) {
        switch (direction) {
          case "right":
            gridOffset.x = (gridOffset.x + speed) % squareSize;
            break;
          case "left":
            gridOffset.x = (gridOffset.x - speed) % squareSize;
            break;
          case "up":
            gridOffset.y = (gridOffset.y - speed) % squareSize;
            break;
          case "down":
            gridOffset.y = (gridOffset.y + speed) % squareSize;
            break;
          case "diagonal":
            gridOffset.x = (gridOffset.x + speed) % squareSize;
            gridOffset.y = (gridOffset.y + speed) % squareSize;
            break;
        }
      }

      ctx.clearRect(0, 0, width, height);

      const offsetX = gridOffset.x % squareSize;
      const offsetY = gridOffset.y % squareSize;

      const numCols = Math.ceil(width / squareSize) + 2;
      const numRows = Math.ceil(height / squareSize) + 2;

      // Draw squares and highlight hovered square
      for (let col = -1; col < numCols; col++) {
        for (let row = -1; row < numRows; row++) {
          const x = col * squareSize + offsetX;
          const y = row * squareSize + offsetY;

          if (col === hoveredSquare.x && row === hoveredSquare.y) {
            ctx.fillStyle = hoverFillColor;
            ctx.fillRect(x, y, squareSize, squareSize);
          }

          ctx.strokeStyle = borderColor;
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, squareSize, squareSize);
        }
      }
    },
  });

  return (
    <div
      ref={containerRef}
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{
        maskImage: "radial-gradient(ellipse 70% 60% at 50% 15%, black 40%, transparent 85%)",
        WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 15%, black 40%, transparent 85%)",
      }}>
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}
