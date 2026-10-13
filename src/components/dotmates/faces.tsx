import type { ReactElement } from "react";
import type { EyeKind, MouthKind, ExpressionKind } from "./types";

export const DEFAULT_INK = "#1A1A1A";

export const EXPRESSION_PRESETS: Record<
  ExpressionKind,
  { eyes?: EyeKind; mouth?: MouthKind }
> = {
  default: {},
  happy: { eyes: "happy", mouth: "grin" },
  thinking: { eyes: "squint", mouth: "wavy" },
  sleeping: { eyes: "sleepy", mouth: "flat" },
  error: { eyes: "cross", mouth: "frown" },
};

export function Eye({
  kind,
  x,
  side,
  ink = DEFAULT_INK,
}: {
  kind: EyeKind;
  x: number;
  side: -1 | 1;
  ink?: string;
}): ReactElement {
  const stroke = {
    fill: "none",
    stroke: ink,
    strokeWidth: 5,
    strokeLinecap: "round" as const,
  };

  switch (kind) {
    case "wide":
      return (
        <>
          <circle cx={x} cy={-6} r={8} fill={ink} />
          <circle cx={x + 2.5} cy={-9} r={2.5} fill="#ffffff" />
        </>
      );
    case "happy":
      return <path d={`M${x - 7} -3Q${x} -14 ${x + 7} -3`} {...stroke} />;
    case "sleepy":
      return <path d={`M${x - 7} -6Q${x} 3 ${x + 7} -6`} {...stroke} />;
    case "wink":
      return side < 0 ? (
        <Eye kind="dot" x={x} side={side} ink={ink} />
      ) : (
        <Eye kind="happy" x={x} side={side} ink={ink} />
      );
    case "cross":
      return (
        <g stroke={ink} strokeWidth={4.5} strokeLinecap="round">
          <line x1={x - 5.5} y1={-11.5} x2={x + 5.5} y2={-0.5} />
          <line x1={x + 5.5} y1={-11.5} x2={x - 5.5} y2={-0.5} />
        </g>
      );
    case "squint":
      return (
        <path
          d={`M${x - 6.5} -6L${x + 6.5} -6`}
          stroke={ink}
          strokeWidth={5}
          strokeLinecap="round"
        />
      );
    default:
      return <circle cx={x} cy={-6} r={5.5} fill={ink} />;
  }
}

export function Mouth({
  kind,
  ink = DEFAULT_INK,
}: {
  kind: MouthKind;
  ink?: string;
}): ReactElement {
  const stroke = {
    fill: "none",
    stroke: ink,
    strokeWidth: 5,
    strokeLinecap: "round" as const,
  };

  switch (kind) {
    case "flat":
      return <path d="M-9 18H9" {...stroke} />;
    case "o":
      return (
        <circle
          cx={0}
          cy={19}
          r={5}
          fill="none"
          stroke={ink}
          strokeWidth={4.5}
        />
      );
    case "smirk":
      return <path d="M-10 17Q4 24 13 12" {...stroke} />;
    case "grin":
      return <path d="M-13 12Q0 30 13 12Z" fill={ink} />;
    case "frown":
      return <path d="M-12 23Q0 12 12 23" {...stroke} />;
    case "wavy":
      return <path d="M-11 18Q-5 13 0 18Q5 23 11 18" {...stroke} />;
    default:
      return <path d="M-12 14Q0 25 12 14" {...stroke} />;
  }
}

export function Blush({ dy = 0 }: { dy?: number }): ReactElement {
  return (
    <g transform={`translate(0 ${dy})`} opacity={0.35} aria-hidden="true">
      <ellipse cx={-30} cy={1} rx={7} ry={4.5} fill="#FF6584" />
      <ellipse cx={30} cy={1} rx={7} ry={4.5} fill="#FF6584" />
    </g>
  );
}
