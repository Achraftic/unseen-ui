"use client";

import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

const WATERMARK_SIZE_CLASS =
  "-mb-[4%] size-64 sm:-mb-[28%] sm:size-84 md:-mb-[32%] md:size-96 lg:-mb-[18%] lg:size-[28rem]";

const LIGHT_SPRING = {
  stiffness: 160,
  damping: 26,
  mass: 0.65,
} as const;

const PARALLAX_SPRING = {
  stiffness: 95,
  damping: 24,
  mass: 0.9,
} as const;

const PRESENCE_SPRING = {
  stiffness: 150,
  damping: 26,
  mass: 0.7,
} as const;

function LogoShapes() {
  return (
    <>
      <path d="M53.71.72c-1.64-.96-3.66-.96-5.3,0l-25.19,14.74,49.26,28.78v58.27l25.13-14.7c1.61-.94,2.6-2.66,2.6-4.53V27.93L53.71.72Z" />
      <path d="M23.27,30.91L0,44.28l36.57,21.36v43.25l23.22-13.35c1.19-.7,1.93-1.98,1.93-3.36v-41.08L27.2,30.91c-1.21-.71-2.72-.71-3.93,0Z" />
      <polygon points="25.5 100.82 25.5 71.64 .56 86.23 25.5 100.82" />
    </>
  );
}

export interface FooterWatermarkProps {
  readonly className?: string;
}

export function FooterWatermark({ className }: FooterWatermarkProps) {
  const logoFrameRef = React.useRef<HTMLDivElement>(null);
  const clipId = React.useId();
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const rawPresence = useMotionValue(0);

  const spotlightX = useSpring(rawX, LIGHT_SPRING);
  const spotlightY = useSpring(rawY, LIGHT_SPRING);
  const smoothNormX = useSpring(normX, PARALLAX_SPRING);
  const smoothNormY = useSpring(normY, PARALLAX_SPRING);
  const presence = useSpring(rawPresence, PRESENCE_SPRING);

  // Inner shadow drifts opposite the pointer, strictly clipped inside the logo paths.
  const innerShadowX = useTransform(smoothNormX, [-1, 1], [6, -6]);
  const innerShadowY = useTransform(smoothNormY, [-1, 1], [5, -5]);

  // Tight spotlight radii focused only on the logo geometry.
  const fillMask = useMotionTemplate`radial-gradient(150px circle at ${spotlightX}px ${spotlightY}px, black 0%, transparent 72%)`;
  const rimMask = useMotionTemplate`radial-gradient(100px circle at ${spotlightX}px ${spotlightY}px, black 0%, transparent 70%)`;

  React.useEffect(() => {
    const frame = logoFrameRef.current;
    if (!frame) return;

    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!hoverQuery.matches) return;

    const updatePointer = (event: PointerEvent, snapIfHidden = false) => {
      const rect = frame.getBoundingClientRect();
      const nextX = event.clientX - rect.left;
      const nextY = event.clientY - rect.top;

      if (snapIfHidden && presence.get() < 0.04) {
        rawX.jump(nextX);
        rawY.jump(nextY);
        spotlightX.jump(nextX);
        spotlightY.jump(nextY);
      } else {
        rawX.set(nextX);
        rawY.set(nextY);
      }

      const nx = (nextX / Math.max(rect.width, 1)) * 2 - 1;
      const ny = (nextY / Math.max(rect.height, 1)) * 2 - 1;
      normX.set(Math.max(-1, Math.min(1, nx)));
      normY.set(Math.max(-1, Math.min(1, ny)));
    };

    const handlePointerEnter = (event: PointerEvent) => {
      if (!hoverQuery.matches || event.pointerType !== "mouse") return;
      updatePointer(event, true);
      rawPresence.set(1);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!hoverQuery.matches || event.pointerType !== "mouse") return;
      updatePointer(event);
    };

    const handlePointerLeave = () => {
      rawPresence.set(0);
      normX.set(0);
      normY.set(0);
    };

    frame.addEventListener("pointerenter", handlePointerEnter);
    frame.addEventListener("pointermove", handlePointerMove);
    frame.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      frame.removeEventListener("pointerenter", handlePointerEnter);
      frame.removeEventListener("pointermove", handlePointerMove);
      frame.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [normX, normY, presence, rawPresence, rawX, rawY, spotlightX, spotlightY]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative flex w-full justify-center overflow-hidden mask-b-from-24 pb-0 select-none",
        className,
      )}>
      {/* Hover target is strictly the logo frame itself, never the footer container */}
      <div ref={logoFrameRef} className={cn("pointer-events-auto relative", WATERMARK_SIZE_CLASS)}>
        {/* Resting watermark + clipped inner shadow layer (zero bleed outside the logo) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100.21 108.89"
          className="relative size-full overflow-visible">
          <defs>
            <clipPath id={clipId}>
              <LogoShapes />
            </clipPath>
          </defs>

          {/* Quiet resting logo */}
          <g className="text-foreground/[0.045] dark:text-foreground/[0.035]" fill="currentColor">
            <LogoShapes />
          </g>

          {/* Inner depth shadow clipped strictly inside the logo silhouette */}
          {!shouldReduceMotion && (
            <g clipPath={`url(#${clipId})`}>
              <motion.g
                style={{ x: innerShadowX, y: innerShadowY, opacity: presence }}
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                className="text-foreground/[0.18] dark:text-background/95 blur-[2.5px]">
                <LogoShapes />
              </motion.g>
            </g>
          )}
        </svg>

        {/* Reduced-motion calm reveal: opacity only on the logo rim */}
        {shouldReduceMotion ? (
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100.21 108.89"
            style={{ opacity: presence }}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
            className="text-foreground/[0.2] dark:text-foreground/[0.22] pointer-events-none absolute inset-0 size-full">
            <LogoShapes />
          </motion.svg>
        ) : (
          <>
            {/* Illuminated facet fill tracked tightly to the cursor */}
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 100.21 108.89"
              style={{
                opacity: presence,
                WebkitMaskImage: fillMask,
                maskImage: fillMask,
              }}
              fill="currentColor"
              className="text-foreground/[0.14] dark:text-foreground/[0.16] pointer-events-none absolute inset-0 size-full">
              <LogoShapes />
            </motion.svg>

            {/* Precision inner edge rim catching the cursor light */}
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 100.21 108.89"
              style={{
                opacity: presence,
                WebkitMaskImage: rimMask,
                maskImage: rimMask,
              }}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"
              className="text-foreground/[0.32] dark:text-foreground/[0.38] pointer-events-none absolute inset-0 size-full">
              <LogoShapes />
            </motion.svg>
          </>
        )}
      </div>
    </div>
  );
}
