import { forwardRef, useId } from "react";
import type { ReactElement } from "react";
import type { AvatarProps } from "./types";

const INK = "#1A1A1A";

export type EyeKind = "dot" | "wide" | "happy" | "sleepy" | "wink";
export type MouthKind = "smile" | "flat" | "o" | "smirk" | "grin";

export type AvatarConfig = {
  /** SVG path data, centered on 0,0 inside a 160x160 viewBox. */
  shape: string;
  defaultColor: string;
  face: { eyes: EyeKind; mouth: MouthKind; dy?: number };
  /** Specular highlight (ellipse). */
  gloss: { cx: number; cy: number; rx: number; ry: number; rotate: number };
  /** Soft bounce light near the bottom edge. */
  bounce: { cy: number; rx: number };
};

function normalizeHex(hex: string): string {
  const h = hex.trim().replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  return /^[0-9a-fA-F]{6}$/.test(full) ? `#${full}` : "#888888";
}

function mix(hex: string, target: string, k: number): string {
  const a = normalizeHex(hex);
  const ch = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16);
  const out = [1, 3, 5].map((i) => Math.round(ch(a, i) + (ch(target, i) - ch(a, i)) * k));
  return `#${out.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function Eye({ kind, x, side }: { kind: EyeKind; x: number; side: -1 | 1 }): ReactElement {
  const stroke = { fill: "none", stroke: INK, strokeWidth: 5, strokeLinecap: "round" as const };
  switch (kind) {
    case "wide":
      return (
        <>
          <circle cx={x} cy={-6} r={8} fill={INK} />
          <circle cx={x + 2.5} cy={-9} r={2.5} fill="#fff" />
        </>
      );
    case "happy":
      return <path d={`M${x - 7} -3Q${x} -14 ${x + 7} -3`} {...stroke} />;
    case "sleepy":
      return <path d={`M${x - 7} -6Q${x} 3 ${x + 7} -6`} {...stroke} />;
    case "wink":
      return side < 0 ? (
        <Eye kind="dot" x={x} side={side} />
      ) : (
        <Eye kind="happy" x={x} side={side} />
      );
    default:
      return <circle cx={x} cy={-6} r={5.5} fill={INK} />;
  }
}

function Mouth({ kind }: { kind: MouthKind }): ReactElement {
  const stroke = { fill: "none", stroke: INK, strokeWidth: 5, strokeLinecap: "round" as const };
  switch (kind) {
    case "flat":
      return <path d="M-9 18H9" {...stroke} />;
    case "o":
      return <circle cx={0} cy={19} r={5} fill="none" stroke={INK} strokeWidth={4.5} />;
    case "smirk":
      return <path d="M-10 17Q4 24 13 12" {...stroke} />;
    case "grin":
      return <path d="M-13 12Q0 30 13 12Z" fill={INK} />;
    default:
      return <path d="M-12 14Q0 25 12 14" {...stroke} />;
  }
}

type BaseProps = AvatarProps & { config: AvatarConfig };

export const AvatarBase = forwardRef<SVGSVGElement, BaseProps>(function AvatarBase(
  { config, size = 64, title, color, face: faceProp, ...rest },
  ref,
) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `${uid}-g`;
  const clipId = `${uid}-c`;
  const titleId = `${uid}-t`;
  const bounceId = `${uid}-b`;
  const base = normalizeHex(color ?? config.defaultColor);
  const { shape, face: defaultFace, gloss, bounce } = config;
  const activeFace = {
    eyes: faceProp?.eyes ?? defaultFace.eyes,
    mouth: faceProp?.mouth ?? defaultFace.mouth,
    dy: faceProp?.dy ?? defaultFace.dy ?? 0,
  };

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 160"
      width={size}
      height={size}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-labelledby={title ? titleId : undefined}
      {...rest}>
      {title ? <title id={titleId}>{title}</title> : null}
      <defs>
        <radialGradient id={gradId} gradientUnits="userSpaceOnUse" cx={-24} cy={-32} r={118}>
          <stop offset={0} stopColor={mix(base, "#ffffff", 0.45)} />
          <stop offset={0.45} stopColor={base} />
          <stop offset={1} stopColor={mix(base, "#000000", 0.38)} />
        </radialGradient>
        <radialGradient
          id={bounceId}
          gradientUnits="userSpaceOnUse"
          cx={0}
          cy={bounce.cy + 14}
          r={bounce.rx}>
          <stop offset={0} stopColor="#fff" stopOpacity={0.3} />
          <stop offset={1} stopColor="#fff" stopOpacity={0} />
        </radialGradient>
        <clipPath id={clipId}>
          <path d={shape} />
        </clipPath>
      </defs>
      <g transform="translate(80 80)">
        <g clipPath={`url(#${clipId})`}>
          <path d={shape} fill={`url(#${gradId})`} />
          <circle cx={0} cy={bounce.cy + 14} r={bounce.rx} fill={`url(#${bounceId})`} />
        </g>
        <ellipse
          cx={gloss.cx}
          cy={gloss.cy}
          rx={gloss.rx}
          ry={gloss.ry}
          transform={`rotate(${gloss.rotate} ${gloss.cx} ${gloss.cy})`}
          fill="#fff"
          opacity={0.55}
        />
        <circle
          cx={gloss.cx + gloss.rx + 8}
          cy={gloss.cy + gloss.ry + 6}
          r={3}
          fill="#fff"
          opacity={0.5}
        />
        <g transform={`translate(0 ${activeFace.dy})`}>
          <Eye kind={activeFace.eyes} x={-20} side={-1} />
          <Eye kind={activeFace.eyes} x={20} side={1} />
          <Mouth kind={activeFace.mouth} />
        </g>
      </g>
    </svg>
  );
});
