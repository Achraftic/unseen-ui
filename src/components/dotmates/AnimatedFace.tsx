"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import type { EyeKind, MouthKind } from "./types";
import { Eye, Mouth, Blush, DEFAULT_INK } from "./faces";

export interface AnimatedFaceProps {
  eyes: EyeKind;
  mouth: MouthKind;
  ink?: string;
  blush?: boolean;
  faceDy?: number;
  /** Whether the face is animated with smooth blinking and idle breathing. Default false. */
  animated?: boolean;
}

export function AnimatedFace({
  eyes,
  mouth,
  ink = DEFAULT_INK,
  blush = false,
  faceDy = 0,
  animated = false,
}: AnimatedFaceProps) {
  const shouldReduceMotion = useReducedMotion();

  // If animation is disabled or user prefers reduced motion, render clean static face
  if (!animated || shouldReduceMotion) {
    return (
      <g transform={`translate(0 ${faceDy})`}>
        {blush && <Blush />}
        <Eye kind={eyes} x={-20} side={-1} ink={ink} />
        <Eye kind={eyes} x={20} side={1} ink={ink} />
        <Mouth kind={mouth} ink={ink} />
      </g>
    );
  }

  // Smooth Natural Blink & Idle Breathing (Infinite Reverse / Loop)
  return (
    <g transform={`translate(0 ${faceDy})`}>
      {blush && (
        <motion.g
          animate={{ opacity: [0.35, 0.5, 0.35] }}
          transition={{
            duration: 3.2,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
            ease: "easeInOut",
          }}>
          <Blush />
        </motion.g>
      )}

      {/* Left eye natural blink */}
      <motion.g
        animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
        transition={{
          duration: 3.2,
          times: [0, 0.88, 0.93, 0.97, 1],
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "-20px -6px" }}>
        <Eye kind={eyes} x={-20} side={-1} ink={ink} />
      </motion.g>

      {/* Right eye natural blink */}
      <motion.g
        animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
        transition={{
          duration: 3.2,
          times: [0, 0.88, 0.93, 0.97, 1],
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "20px -6px" }}>
        <Eye kind={eyes} x={20} side={1} ink={ink} />
      </motion.g>

      {/* Mouth subtle idle breathing */}
      <motion.g
        animate={{
          scaleY: [1, 1.1, 1],
          scaleX: [1, 0.97, 1],
          y: [0, 0.5, 0],
        }}
        transition={{
          duration: 3.2,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "0px 16px" }}>
        <Mouth kind={mouth} ink={ink} />
      </motion.g>
    </g>
  );
}
