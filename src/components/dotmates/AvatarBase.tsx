import { forwardRef, useId } from "react";
import type {
  AvatarProps,
  AvatarAnchors,
  EyeKind,
  MouthKind,
} from "./types";
import { Eye, Mouth, Blush, DEFAULT_INK, EXPRESSION_PRESETS } from "./faces";
import { Accessory } from "./accessories";

export type { EyeKind, MouthKind };

export type AvatarConfig = {
  /** SVG path data, centered on 0,0 inside a 160x160 viewBox. */
  shape: string;
  defaultColor: string;
  face: { eyes: EyeKind; mouth: MouthKind; dy?: number };
  /** Specular highlight (ellipse). */
  gloss: { cx: number; cy: number; rx: number; ry: number; rotate: number };
  /** Soft bounce light near the bottom edge. */
  bounce: { cy: number; rx: number };
  /** Optional wearable accessory anchors. */
  anchors?: AvatarAnchors;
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

  const toHex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function mixHex(hexA: string, hexB: string, k: number): string {
  const a = normalizeHex(hexA);
  const b = normalizeHex(hexB);
  const ch = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16);
  const out = [1, 3, 5].map((i) =>
    Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * k),
  );
  return `#${out.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function deriveShadingColors(hex: string) {
  const [h, s, l] = hexToHsl(hex);

  // Warm highlight shift: shift hue slightly towards golden/warm
  const warmHueShift = h > 50 && h < 230 ? -8 : +8;
  const highlight = hslToHex(
    h + warmHueShift,
    Math.max(0.25, s * 0.72),
    Math.min(0.96, l + 0.3),
  );

  const base = normalizeHex(hex);

  // Shadow shift: hue-shifted, slightly MORE saturated darker tone
  const coolHueShift = h > 60 && h < 240 ? -10 : +12;
  const midShadow = hslToHex(
    h + coolHueShift * 0.6,
    Math.min(1, s * 1.15),
    Math.max(0.2, l * 0.74),
  );
  const deepShadow = hslToHex(
    h + coolHueShift,
    Math.min(1, s * 1.25),
    Math.max(0.12, l * 0.46),
  );

  // Ambient occlusion edge darkening
  const edgeAO = hslToHex(
    h + coolHueShift,
    Math.min(1, s * 1.2),
    Math.max(0.08, l * 0.35),
  );

  // Subsurface glow in lower-middle area
  const sssGlow = hslToHex(
    h,
    Math.min(1, s * 1.35),
    Math.min(0.75, l * 1.08 + 0.05),
  );

  // Rim light opposite main light
  const rimLight = hslToHex(
    h + warmHueShift * 0.5,
    Math.max(0.2, s * 0.65),
    Math.min(0.93, l + 0.28),
  );

  // Tinted bounce light: body color lightened and desaturated slightly
  const bounceColor = hslToHex(
    h,
    Math.max(0.15, s * 0.52),
    Math.min(0.92, l + 0.36),
  );

  return {
    h,
    s,
    l,
    highlight,
    base,
    midShadow,
    deepShadow,
    edgeAO,
    sssGlow,
    rimLight,
    bounceColor,
  };
}

type BaseProps = AvatarProps & { config: AvatarConfig };

export const AvatarBase = forwardRef<SVGSVGElement, BaseProps>(function AvatarBase(
  {
    config,
    size = 64,
    title,
    color,
    face: faceProp,
    expression = "default",
    eyes: eyesProp,
    mouth: mouthProp,
    blush,
    gloss: glossProp = "plastic",
    accessory = "none",
    pattern = "none",
    outline,
    ink = DEFAULT_INK,
    gradient,
    ...rest
  },
  ref,
) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const colorTag = normalizeHex(color ?? config.defaultColor)
    .replace("#", "")
    .toLowerCase();
  const uid = `${rawId}_${colorTag}`;
  const gradId = `${uid}-g`;
  const aoId = `${uid}-ao`;
  const sssId = `${uid}-sss`;
  const rimId = `${uid}-rim`;
  const specId = `${uid}-sp`;
  const glintId = `${uid}-gl`;
  const bounceId = `${uid}-b`;
  const clipId = `${uid}-c`;
  const titleId = `${uid}-t`;
  const patId = `${uid}-pat`;

  // Color & gradient resolution (precedence: gradient > color > config.defaultColor)
  const isGradientTuple = Array.isArray(gradient) && gradient.length >= 2;
  const baseColorInput = isGradientTuple
    ? gradient[0]
    : typeof gradient === "string"
      ? gradient
      : (color ?? config.defaultColor);

  const baseHex = normalizeHex(baseColorInput);
  const derived = deriveShadingColors(baseHex);

  const highlightColor = isGradientTuple
    ? normalizeHex(gradient[0])
    : derived.highlight;
  const deepShadowColor = isGradientTuple
    ? normalizeHex(gradient[1])
    : derived.deepShadow;
  const baseBodyColor = isGradientTuple
    ? mixHex(highlightColor, deepShadowColor, 0.42)
    : derived.base;
  const midShadowColor = isGradientTuple
    ? mixHex(highlightColor, deepShadowColor, 0.72)
    : derived.midShadow;

  const { shape, face: defaultFace, gloss, bounce, anchors } = config;

  // Face resolution: explicit prop > faceProp > expression preset > avatar default
  const exprPreset = EXPRESSION_PRESETS[expression] ?? {};
  const activeEyes =
    eyesProp ?? faceProp?.eyes ?? exprPreset.eyes ?? defaultFace.eyes;
  const activeMouth =
    mouthProp ?? faceProp?.mouth ?? exprPreset.mouth ?? defaultFace.mouth;
  const activeDy = faceProp?.dy ?? defaultFace.dy ?? 0;

  // Secondary reflection coordinates
  const glintX = gloss.cx + gloss.rx * 0.65 + 6;
  const glintY = gloss.cy + gloss.ry * 0.55 + 5;
  const glintRx = Math.max(3, gloss.rx * 0.38);
  const glintRy = Math.max(2.5, gloss.ry * 0.32);

  // Sticker outline
  const outlineWidth =
    typeof outline === "number" ? outline : outline ? 3.5 : 0;
  const outlineStrokeColor = hslToHex(
    derived.h,
    Math.min(1, derived.s * 1.25),
    Math.max(0.08, derived.l * 0.28),
  );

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
        {/* Base 4-stop volumetric radial gradient from top-left */}
        <radialGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          cx={-26}
          cy={-34}
          r={122}>
          <stop offset="0%" stopColor={highlightColor} />
          <stop offset="38%" stopColor={baseBodyColor} />
          <stop offset="72%" stopColor={midShadowColor} />
          <stop offset="100%" stopColor={deepShadowColor} />
        </radialGradient>

        {/* Ambient occlusion edge darkening */}
        <radialGradient
          id={aoId}
          gradientUnits="userSpaceOnUse"
          cx={0}
          cy={0}
          r={76}>
          <stop offset="0%" stopColor={derived.edgeAO} stopOpacity={0} />
          <stop offset="55%" stopColor={derived.edgeAO} stopOpacity={0} />
          <stop offset="85%" stopColor={derived.edgeAO} stopOpacity={0.18} />
          <stop offset="100%" stopColor={derived.edgeAO} stopOpacity={0.3} />
        </radialGradient>

        {/* Subsurface glow in lower-middle area */}
        <radialGradient
          id={sssId}
          gradientUnits="userSpaceOnUse"
          cx={4}
          cy={18}
          r={58}>
          <stop offset="0%" stopColor={derived.sssGlow} stopOpacity={0.22} />
          <stop offset="50%" stopColor={derived.sssGlow} stopOpacity={0.1} />
          <stop offset="100%" stopColor={derived.sssGlow} stopOpacity={0} />
        </radialGradient>

        {/* Rim light along bottom-right edge */}
        <radialGradient
          id={rimId}
          gradientUnits="userSpaceOnUse"
          cx={44}
          cy={44}
          r={58}>
          <stop offset="0%" stopColor={derived.rimLight} stopOpacity={0.32} />
          <stop offset="35%" stopColor={derived.rimLight} stopOpacity={0.16} />
          <stop offset="70%" stopColor={derived.rimLight} stopOpacity={0.04} />
          <stop offset="100%" stopColor={derived.rimLight} stopOpacity={0} />
        </radialGradient>

        {/* Main specular highlight */}
        <radialGradient id={specId} cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.9} />
          <stop offset="35%" stopColor="#ffffff" stopOpacity={0.65} />
          <stop offset="75%" stopColor="#ffffff" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>

        {/* Secondary window glint gradient */}
        <radialGradient id={glintId} cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.75} />
          <stop offset="45%" stopColor="#ffffff" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>

        {/* Tinted bounce light at bottom */}
        <radialGradient
          id={bounceId}
          gradientUnits="userSpaceOnUse"
          cx={0}
          cy={bounce.cy + 14}
          r={bounce.rx}>
          <stop
            offset="0%"
            stopColor={derived.bounceColor}
            stopOpacity={glossProp === "soft" ? 0.22 : 0.45}
          />
          <stop
            offset="50%"
            stopColor={derived.bounceColor}
            stopOpacity={glossProp === "soft" ? 0.1 : 0.2}
          />
          <stop offset="100%" stopColor={derived.bounceColor} stopOpacity={0} />
        </radialGradient>

        {/* Pattern definitions */}
        {pattern === "stripes" && (
          <pattern
            id={patId}
            width="16"
            height="16"
            patternTransform="rotate(45 0 0)"
            patternUnits="userSpaceOnUse">
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="16"
              stroke="#ffffff"
              strokeWidth="4"
              opacity="0.15"
            />
          </pattern>
        )}
        {pattern === "dots" && (
          <pattern
            id={patId}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="3" fill="#ffffff" opacity="0.15" />
          </pattern>
        )}
        {pattern === "spots" && (
          <pattern
            id={patId}
            width="26"
            height="26"
            patternUnits="userSpaceOnUse">
            <circle cx="6" cy="7" r="3.5" fill="#ffffff" opacity="0.14" />
            <circle cx="19" cy="18" r="2.8" fill="#ffffff" opacity="0.16" />
            <circle cx="18" cy="6" r="1.6" fill="#ffffff" opacity="0.13" />
          </pattern>
        )}

        <clipPath id={clipId}>
          <path d={shape} />
        </clipPath>
      </defs>

      <g transform="translate(80 80)">
        {/* Shading layers inside clipPath */}
        <g clipPath={`url(#${clipId})`}>
          {glossProp === "none" ? (
            /* Flat single color fill */
            <path d={shape} fill={baseHex} />
          ) : (
            <>
              {/* Base body gradient */}
              <path d={shape} fill={`url(#${gradId})`} />

              {/* Volumetric shading layers (plastic mode) */}
              {glossProp === "plastic" && (
                <>
                  <path d={shape} fill={`url(#${aoId})`} />
                  <path d={shape} fill={`url(#${sssId})`} />
                  <path d={shape} fill={`url(#${rimId})`} />
                </>
              )}

              {/* Rim light in soft mode */}
              {glossProp === "soft" && (
                <path d={shape} fill={`url(#${rimId})`} opacity={0.5} />
              )}

              {/* Tinted bounce light (plastic & soft modes) */}
              {(glossProp === "plastic" || glossProp === "soft") && (
                <circle
                  cx={0}
                  cy={bounce.cy + 14}
                  r={bounce.rx}
                  fill={`url(#${bounceId})`}
                />
              )}

              {/* Pattern texture overlay */}
              {pattern !== "none" && (
                <path d={shape} fill={`url(#${patId})`} />
              )}

              {/* Main specular highlight */}
              {glossProp === "plastic" && (
                <ellipse
                  cx={gloss.cx}
                  cy={gloss.cy}
                  rx={gloss.rx}
                  ry={gloss.ry}
                  transform={`rotate(${gloss.rotate} ${gloss.cx} ${gloss.cy})`}
                  fill={`url(#${specId})`}
                />
              )}
              {glossProp === "soft" && (
                <ellipse
                  cx={gloss.cx}
                  cy={gloss.cy}
                  rx={gloss.rx}
                  ry={gloss.ry}
                  transform={`rotate(${gloss.rotate} ${gloss.cx} ${gloss.cy})`}
                  fill={`url(#${specId})`}
                  opacity={0.45}
                />
              )}

              {/* Secondary glint reflections (plastic only) */}
              {glossProp === "plastic" && (
                <>
                  <ellipse
                    cx={glintX}
                    cy={glintY}
                    rx={glintRx}
                    ry={glintRy}
                    transform={`rotate(${gloss.rotate} ${glintX} ${glintY})`}
                    fill={`url(#${glintId})`}
                  />
                  <circle
                    cx={glintX + 1.2}
                    cy={glintY - 1.2}
                    r={1.5}
                    fill="#ffffff"
                    opacity={0.88}
                  />
                </>
              )}
            </>
          )}

          {/* Pattern overlay for flat/matte mode if active */}
          {(glossProp === "none" || glossProp === "matte") &&
            pattern !== "none" && <path d={shape} fill={`url(#${patId})`} />}
        </g>

        {/* Sticker outline (drawn outside clipPath so it stays whole) */}
        {outlineWidth > 0 && (
          <path
            d={shape}
            fill="none"
            stroke={outlineStrokeColor}
            strokeWidth={outlineWidth}
            strokeLinejoin="round"
            aria-hidden="true"
          />
        )}

        {/* Face remains outside clipPath */}
        <g transform={`translate(0 ${activeDy})`}>
          {blush && <Blush />}
          <Eye kind={activeEyes} x={-20} side={-1} ink={ink} />
          <Eye kind={activeEyes} x={20} side={1} ink={ink} />
          <Mouth kind={activeMouth} ink={ink} />
        </g>

        {/* Wearable accessory layered on top */}
        <Accessory
          kind={accessory}
          anchors={anchors}
          faceDy={activeDy}
          ink={ink}
        />
      </g>
    </svg>
  );
});
