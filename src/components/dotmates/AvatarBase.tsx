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

function hexToHsl(hex: string): [number, number, number] {
  const norm = normalizeHex(hex);
  const r = parseInt(norm.slice(1, 3), 16) / 255;
  const g = parseInt(norm.slice(3, 5), 16) / 255;
  const b = parseInt(norm.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return [h * 360, s, l];
}

function hslToHex(h: number, s: number, l: number): string {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(1, s));
  l = Math.max(0, Math.min(1, l));

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;

  if (h >= 0 && h < 60) {
    r = c;
    g = x;
    b = 0;
  } else if (h >= 60 && h < 120) {
    r = x;
    g = c;
    b = 0;
  } else if (h >= 120 && h < 180) {
    r = 0;
    g = c;
    b = x;
  } else if (h >= 180 && h < 240) {
    r = 0;
    g = x;
    b = c;
  } else if (h >= 240 && h < 300) {
    r = x;
    g = 0;
    b = c;
  } else {
    r = c;
    g = 0;
    b = x;
  }

  const toHex = (n: number) => Math.round((n + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function deriveShadingColors(hex: string) {
  const [h, s, l] = hexToHsl(hex);

  // Warm highlight shift: shift hue slightly towards golden/warm
  const warmHueShift = h > 50 && h < 230 ? -8 : +8;
  const highlight = hslToHex(h + warmHueShift, Math.max(0.25, s * 0.72), Math.min(0.96, l + 0.3));

  const base = normalizeHex(hex);

  // Shadow shift: hue-shifted, slightly MORE saturated darker tone
  const coolHueShift = h > 60 && h < 240 ? -10 : +12;
  const midShadow = hslToHex(h + coolHueShift * 0.6, Math.min(1, s * 1.15), Math.max(0.2, l * 0.74));
  const deepShadow = hslToHex(h + coolHueShift, Math.min(1, s * 1.25), Math.max(0.12, l * 0.46));

  // Ambient occlusion edge darkening
  const edgeAO = hslToHex(h + coolHueShift, Math.min(1, s * 1.2), Math.max(0.08, l * 0.35));

  // Subsurface glow in lower-middle area
  const sssGlow = hslToHex(h, Math.min(1, s * 1.35), Math.min(0.75, l * 1.08 + 0.05));

  // Rim light opposite main light
  const rimLight = hslToHex(h + warmHueShift * 0.5, Math.max(0.2, s * 0.65), Math.min(0.93, l + 0.28));

  // Tinted bounce light: body color lightened and desaturated slightly
  const bounceColor = hslToHex(h, Math.max(0.15, s * 0.52), Math.min(0.92, l + 0.36));

  return { highlight, base, midShadow, deepShadow, edgeAO, sssGlow, rimLight, bounceColor };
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
  const aoId = `${uid}-ao`;
  const sssId = `${uid}-sss`;
  const rimId = `${uid}-rim`;
  const specId = `${uid}-sp`;
  const glintId = `${uid}-gl`;
  const bounceId = `${uid}-b`;
  const clipId = `${uid}-c`;
  const titleId = `${uid}-t`;

  const baseHex = normalizeHex(color ?? config.defaultColor);
  const colors = deriveShadingColors(baseHex);

  const { shape, face: defaultFace, gloss, bounce } = config;
  const activeFace = {
    eyes: faceProp?.eyes ?? defaultFace.eyes,
    mouth: faceProp?.mouth ?? defaultFace.mouth,
    dy: faceProp?.dy ?? defaultFace.dy ?? 0,
  };

  // Secondary reflection coordinates
  const glintX = gloss.cx + gloss.rx * 0.65 + 6;
  const glintY = gloss.cy + gloss.ry * 0.55 + 5;
  const glintRx = Math.max(3, gloss.rx * 0.38);
  const glintRy = Math.max(2.5, gloss.ry * 0.32);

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
        {/* 1. Base 4-stop volumetric radial gradient from top-left */}
        <radialGradient id={gradId} gradientUnits="userSpaceOnUse" cx={-26} cy={-34} r={122}>
          <stop offset="0%" stopColor={colors.highlight} />
          <stop offset="38%" stopColor={colors.base} />
          <stop offset="72%" stopColor={colors.midShadow} />
          <stop offset="100%" stopColor={colors.deepShadow} />
        </radialGradient>

        {/* 2. Edge darkening (ambient occlusion) */}
        <radialGradient id={aoId} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={76}>
          <stop offset="0%" stopColor={colors.edgeAO} stopOpacity={0} />
          <stop offset="55%" stopColor={colors.edgeAO} stopOpacity={0} />
          <stop offset="85%" stopColor={colors.edgeAO} stopOpacity={0.18} />
          <stop offset="100%" stopColor={colors.edgeAO} stopOpacity={0.3} />
        </radialGradient>

        {/* 3. Subsurface glow in lower-middle area */}
        <radialGradient id={sssId} gradientUnits="userSpaceOnUse" cx={4} cy={18} r={58}>
          <stop offset="0%" stopColor={colors.sssGlow} stopOpacity={0.22} />
          <stop offset="50%" stopColor={colors.sssGlow} stopOpacity={0.1} />
          <stop offset="100%" stopColor={colors.sssGlow} stopOpacity={0} />
        </radialGradient>

        {/* 4. Soft rim light along bottom-right edge */}
        <radialGradient id={rimId} gradientUnits="userSpaceOnUse" cx={44} cy={44} r={58}>
          <stop offset="0%" stopColor={colors.rimLight} stopOpacity={0.32} />
          <stop offset="35%" stopColor={colors.rimLight} stopOpacity={0.16} />
          <stop offset="70%" stopColor={colors.rimLight} stopOpacity={0.04} />
          <stop offset="100%" stopColor={colors.rimLight} stopOpacity={0} />
        </radialGradient>

        {/* 5. Main specular highlight (soft gradient, no hard edges) */}
        <radialGradient id={specId} cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.9} />
          <stop offset="35%" stopColor="#ffffff" stopOpacity={0.65} />
          <stop offset="75%" stopColor="#ffffff" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>

        {/* 6. Secondary window glint gradient */}
        <radialGradient id={glintId} cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.75} />
          <stop offset="45%" stopColor="#ffffff" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>

        {/* 7. Tinted bounce light at bottom */}
        <radialGradient
          id={bounceId}
          gradientUnits="userSpaceOnUse"
          cx={0}
          cy={bounce.cy + 14}
          r={bounce.rx}>
          <stop offset="0%" stopColor={colors.bounceColor} stopOpacity={0.45} />
          <stop offset="50%" stopColor={colors.bounceColor} stopOpacity={0.2} />
          <stop offset="100%" stopColor={colors.bounceColor} stopOpacity={0} />
        </radialGradient>

        <clipPath id={clipId}>
          <path d={shape} />
        </clipPath>
      </defs>
      <g transform="translate(80 80)">
        {/* Shading layers inside clipPath */}
        <g clipPath={`url(#${clipId})`}>
          {/* Layer 1: Base volumetric body */}
          <path d={shape} fill={`url(#${gradId})`} />

          {/* Layer 2: Ambient occlusion edge darkening */}
          <path d={shape} fill={`url(#${aoId})`} />

          {/* Layer 3: Subsurface glow */}
          <path d={shape} fill={`url(#${sssId})`} />

          {/* Layer 4: Soft rim light opposite main light */}
          <path d={shape} fill={`url(#${rimId})`} />

          {/* Layer 7: Tinted bounce light at bottom */}
          <circle cx={0} cy={bounce.cy + 14} r={bounce.rx} fill={`url(#${bounceId})`} />

          {/* Layer 5: Main specular highlight (soft gradient) */}
          <ellipse
            cx={gloss.cx}
            cy={gloss.cy}
            rx={gloss.rx}
            ry={gloss.ry}
            transform={`rotate(${gloss.rotate} ${gloss.cx} ${gloss.cy})`}
            fill={`url(#${specId})`}
          />

          {/* Layer 6a: Secondary window glint reflection */}
          <ellipse
            cx={glintX}
            cy={glintY}
            rx={glintRx}
            ry={glintRy}
            transform={`rotate(${gloss.rotate} ${glintX} ${glintY})`}
            fill={`url(#${glintId})`}
          />

          {/* Layer 6b: Crisp pin-point specular dot */}
          <circle
            cx={glintX + 1.2}
            cy={glintY - 1.2}
            r={1.5}
            fill="#ffffff"
            opacity={0.88}
          />
        </g>

        {/* Face remains outside clipPath */}
        <g transform={`translate(0 ${activeFace.dy})`}>
          <Eye kind={activeFace.eyes} x={-20} side={-1} />
          <Eye kind={activeFace.eyes} x={20} side={1} />
          <Mouth kind={activeFace.mouth} />
        </g>
      </g>
    </svg>
  );
});
