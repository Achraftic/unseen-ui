"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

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

  // Color scheme adapted to ShadowUI's warm editorial OKLCH palette
  const isDark = resolvedTheme === "dark";
  const borderColor = isDark ? "rgba(253, 252, 248, 0.06)" : "rgba(16, 16, 16, 0.05)";
  const hoverFillColor = isDark ? "rgba(253, 252, 248, 0.04)" : "rgba(16, 16, 16, 0.03)";

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Grid animation offsets
    const gridOffset = { x: 0, y: 0 };
    const hoveredSquare = { x: -1, y: -1 };

    // Set canvas dimensions with device pixel ratio cap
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

    // Pause animation when scrolled out of view (Vercel performance optimization)
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(container);

    // Mouse movement handler
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const adjustedX = mouseX - (gridOffset.x % squareSize);
      const adjustedY = mouseY - (gridOffset.y % squareSize);

      hoveredSquare.x = Math.floor(adjustedX / squareSize);
      hoveredSquare.y = Math.floor(adjustedY / squareSize);
    };

    const handleMouseLeave = () => {
      hoveredSquare.x = -1;
      hoveredSquare.y = -1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    // Draw frame
    const draw = () => {
      const width = canvas.width / Math.min(window.devicePixelRatio || 1, 2);
      const height = canvas.height / Math.min(window.devicePixelRatio || 1, 2);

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
    };

    // Animation loop
    const animate = () => {
      if (isVisible && !prefersReducedMotion) {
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
        draw();
      } else if (prefersReducedMotion) {
        draw();
        return; // No loop if reduced motion is preferred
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
  }, [direction, speed, squareSize, borderColor, hoverFillColor]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      style={{
        maskImage:
          "radial-gradient(ellipse 70% 60% at 50% 15%, black 40%, transparent 85%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 70% 60% at 50% 15%, black 40%, transparent 85%)",
      }}
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}
