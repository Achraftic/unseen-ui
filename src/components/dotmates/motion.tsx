"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  type TargetAndTransition,
  type Transition,
  type Easing,
  type HTMLMotionProps,
} from "motion/react";

export type DotmateAnimationState =
  | "float"
  | "breathe"
  | "bounce"
  | "sway"
  | "wobble"
  | "sleep";

export interface AnimationStateDefinition {
  id: DotmateAnimationState;
  label: string;
  description: string;
  animate: TargetAndTransition;
  duration: number;
  ease: Easing | Easing[];
}

export const DOTMATES_ANIMATION_STATES: Record<
  DotmateAnimationState,
  AnimationStateDefinition
> = {
  float: {
    id: "float",
    label: "Float",
    description: "Weightless gentle levitation with subtle tilt",
    animate: {
      y: [0, -8, 0],
      rotate: [-1.5, 1.5, -1.5],
    },
    duration: 2.8,
    ease: "easeInOut",
  },
  breathe: {
    id: "breathe",
    label: "Breathe",
    description: "Organic squash and stretch breathing rhythm",
    animate: {
      y: [0, -2, 0],
      scaleY: [1, 1.05, 1],
      scaleX: [1, 0.97, 1],
    },
    duration: 3.2,
    ease: [0.77, 0, 0.175, 1],
  },
  bounce: {
    id: "bounce",
    label: "Bounce",
    description: "Energetic, playful bobbing with spring squish",
    animate: {
      y: [0, -12, 0],
      scaleY: [1, 1.08, 0.95, 1],
      scaleX: [1, 0.94, 1.04, 1],
    },
    duration: 1.8,
    ease: "easeInOut",
  },
  sway: {
    id: "sway",
    label: "Sway",
    description: "Curious, inquisitive head-tilt and horizontal sway",
    animate: {
      x: [-4, 4, -4],
      rotate: [-4.5, 4.5, -4.5],
      y: [0, -3, 0],
    },
    duration: 3.0,
    ease: "easeInOut",
  },
  wobble: {
    id: "wobble",
    label: "Wobble",
    description: "Cute gelatinous wobble and squishy reaction",
    animate: {
      rotate: [-3, 3, -1.5, 1.5, 0],
      scaleX: [1, 1.04, 0.96, 1.02, 1],
      scaleY: [1, 0.96, 1.04, 0.98, 1],
    },
    duration: 2.2,
    ease: "easeInOut",
  },
  sleep: {
    id: "sleep",
    label: "Sleep",
    description: "Ultra-slow, soothing restful drifting",
    animate: {
      y: [0, -3.5, 0],
      rotate: [-0.8, 0.8, -0.8],
      scaleY: [1, 1.02, 1],
    },
    duration: 4.4,
    ease: "easeInOut",
  },
};

/**
 * Returns deterministic offset timings based on character ID or index
 * so that avatar ensembles don't oscillate like synchronized robots.
 */
export function getDotmatePersonalityTiming(idOrIndex: string | number): {
  delay: number;
  durationMultiplier: number;
} {
  const hash =
    typeof idOrIndex === "number"
      ? idOrIndex
      : idOrIndex.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  const delay = ((hash % 10) / 10) * 0.7; // 0.0s to 0.63s stagger
  const durationMultiplier = 0.92 + ((hash % 5) / 5) * 0.2; // 0.92x to 1.12x speed variance

  return { delay, durationMultiplier };
}

export interface AnimatedDotmateProps extends Omit<HTMLMotionProps<"div">, "animate"> {
  /** The animation preset state to play. Default: "float" */
  state?: DotmateAnimationState;
  /** Whether animation is currently active. If false, rests in neutral pose. Default: true */
  isAnimated?: boolean;
  /** Optional delay before loop starts. */
  delay?: number;
  /** Optional custom duration in seconds override. */
  duration?: number;
  /** Custom multiplier for duration. */
  durationMultiplier?: number;
  /** Children (typically a DotMate SVG component). */
  children: React.ReactNode;
}

export function AnimatedDotmate({
  state = "float",
  isAnimated = true,
  delay,
  duration,
  durationMultiplier = 1,
  className,
  children,
  style,
  ...props
}: AnimatedDotmateProps) {
  const shouldReduceMotion = useReducedMotion();
  const config = DOTMATES_ANIMATION_STATES[state] ?? DOTMATES_ANIMATION_STATES.float;

  const actualDuration = (duration ?? config.duration) * durationMultiplier;
  const actualDelay = delay ?? 0;

  const active = isAnimated && !shouldReduceMotion;

  const transition: Transition = active
    ? {
        duration: actualDuration,
        delay: actualDelay,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "reverse",
        ease: config.ease,
      }
    : {
        duration: 0.35,
        ease: [0.23, 1, 0.32, 1],
      };

  return (
    <motion.div
      animate={
        active
          ? config.animate
          : {
              x: 0,
              y: 0,
              rotate: 0,
              scaleX: 1,
              scaleY: 1,
            }
      }
      transition={transition}
      className={className}
      style={{
        transformOrigin: "bottom center",
        willChange: active ? "transform" : undefined,
        ...style,
      }}
      {...props}>
      {children}
    </motion.div>
  );
}
