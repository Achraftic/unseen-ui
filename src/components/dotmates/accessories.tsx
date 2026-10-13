import type { ReactElement } from "react";
import type { AccessoryKind, AvatarAnchors } from "./types";
import { DEFAULT_INK } from "./faces";

interface AccessoryProps {
  kind: AccessoryKind;
  anchors?: AvatarAnchors;
  faceDy?: number;
  ink?: string;
}

export function Accessory({
  kind,
  anchors,
  faceDy = 0,
  ink = DEFAULT_INK,
}: AccessoryProps): ReactElement | null {
  if (kind === "none") return null;

  const top: readonly [number, number] = anchors?.top ?? [0, -60];
  const eyeLine = (anchors?.eyeLine ?? 0) + faceDy - 6;
  const left: readonly [number, number] = anchors?.left ?? [-56, 4];
  const right: readonly [number, number] = anchors?.right ?? [56, 4];
  const chest: readonly [number, number] = anchors?.chest ?? [0, 36];

  switch (kind) {
    case "glasses":
      return (
        <g stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" aria-hidden="true">
          {/* Left Frame */}
          <rect x={-32} y={eyeLine - 11} width={22} height={20} rx={6} />
          {/* Right Frame */}
          <rect x={10} y={eyeLine - 11} width={22} height={20} rx={6} />
          {/* Bridge */}
          <path d={`M-10 ${eyeLine - 2}Q0 ${eyeLine - 5} 10 ${eyeLine - 2}`} />
          {/* Subtle frame glints */}
          <line x1={-26} y1={eyeLine - 7} x2={-20} y2={eyeLine - 7} stroke="#ffffff" strokeWidth={2} />
          <line x1={16} y1={eyeLine - 7} x2={22} y2={eyeLine - 7} stroke="#ffffff" strokeWidth={2} />
        </g>
      );

    case "headphones": {
      const padY = (left[1] + right[1]) / 2;
      return (
        <g aria-hidden="true">
          {/* Headband */}
          <path
            d={`M${left[0] + 4} ${left[1]}C${left[0] + 6} ${top[1] - 12} ${right[0] - 6} ${top[1] - 12} ${right[0] - 4} ${right[1]}`}
            fill="none"
            stroke={ink}
            strokeWidth={5}
            strokeLinecap="round"
          />
          {/* Ear pads */}
          <rect
            x={left[0] - 6}
            y={padY - 14}
            width={12}
            height={28}
            rx={6}
            fill={ink}
          />
          <rect
            x={right[0] - 6}
            y={padY - 14}
            width={12}
            height={28}
            rx={6}
            fill={ink}
          />
        </g>
      );
    }

    case "hat":
      return (
        <g transform={`translate(${top[0]} ${top[1]})`} aria-hidden="true">
          {/* Beanie crown */}
          <path
            d="M-24 2C-24 -24 24 -24 24 2Z"
            fill={ink}
          />
          {/* Folded brim */}
          <rect
            x={-28}
            y={-2}
            width={56}
            height={9}
            rx={4.5}
            fill={ink}
            stroke="#ffffff"
            strokeWidth={1.5}
          />
          {/* Pom-pom */}
          <circle cx={0} cy={-24} r={6} fill={ink} />
          <circle cx={-1.5} cy={-25.5} r={1.5} fill="#ffffff" />
        </g>
      );

    case "bow":
      return (
        <g transform={`translate(${chest[0]} ${chest[1]})`} aria-hidden="true">
          {/* Left wing */}
          <path d="M0 0L-17 -9Q-21 0 -17 9Z" fill={ink} />
          {/* Right wing */}
          <path d="M0 0L17 -9Q21 0 17 9Z" fill={ink} />
          {/* Center knot */}
          <circle cx={0} cy={0} r={4.5} fill={ink} stroke="#ffffff" strokeWidth={1.5} />
        </g>
      );

    case "antenna":
      return (
        <g transform={`translate(${top[0]} ${top[1]})`} aria-hidden="true">
          <path
            d="M0 2Q5 -12 0 -22"
            fill="none"
            stroke={ink}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <circle cx={0} cy={-25} r={6.5} fill={ink} />
          <circle cx={-1.8} cy={-26.8} r={2} fill="#ffffff" />
        </g>
      );

    case "badge":
      return (
        <g transform={`translate(${chest[0] + 24} ${chest[1] - 4})`} aria-hidden="true">
          {/* Star badge plate */}
          <circle cx={0} cy={0} r={10} fill={ink} />
          {/* Inner gold/white star */}
          <path
            d="M0 -6.5L1.8 -2.2L6.5 -1.8L3 -0.2L4.2 4.5L0 2.2L-4.2 4.5L-3 -0.2L-6.5 -1.8L-1.8 -2.2Z"
            fill="#ffffff"
          />
        </g>
      );

    default:
      return null;
  }
}
