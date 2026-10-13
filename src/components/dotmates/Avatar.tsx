import { forwardRef } from "react";
import type { ComponentType } from "react";
import type {
  AvatarProps,
  ExpressionKind,
  EyeKind,
  MouthKind,
  GlossKind,
  AccessoryKind,
  PatternKind,
} from "./types";
import { Pip } from "./Pip";
import { Moss } from "./Moss";
import { Juno } from "./Juno";
import { Otto } from "./Otto";
import { Bea } from "./Bea";
import { Kai } from "./Kai";
import { Nova } from "./Nova";
import { Rex } from "./Rex";
import { Lio } from "./Lio";
import { Zuri } from "./Zuri";
import { Nimbus } from "./Nimbus";
import { Bo } from "./Bo";
import { Dew } from "./Dew";
import { Aegis } from "./Aegis";
import { Stella } from "./Stella";
import { Octo } from "./Octo";
import { Mochi } from "./Mochi";

export const SHAPE_NAMES = [
  "circle",
  "squircle",
  "pill",
  "triangle",
  "diamond",
  "hexagon",
  "flower",
  "egg",
  "wide-pill",
  "arch",
  "cloud",
  "bean",
  "teardrop",
  "shield",
  "star",
  "octagon",
  "mochi",
] as const;

export type ShapeName = (typeof SHAPE_NAMES)[number];

export const AVATAR_REGISTRY = {
  // Canonical shape names
  circle: Pip,
  squircle: Moss,
  pill: Juno,
  triangle: Otto,
  diamond: Bea,
  hexagon: Kai,
  flower: Nova,
  egg: Rex,
  "wide-pill": Lio,
  arch: Zuri,
  cloud: Nimbus,
  bean: Bo,
  teardrop: Dew,
  shield: Aegis,
  star: Stella,
  octagon: Octo,
  mochi: Mochi,

  // Direct avatar name aliases
  pip: Pip,
  moss: Moss,
  juno: Juno,
  otto: Otto,
  bea: Bea,
  kai: Kai,
  nova: Nova,
  rex: Rex,
  lio: Lio,
  zuri: Zuri,
  nimbus: Nimbus,
  bo: Bo,
  dew: Dew,
  aegis: Aegis,
  stella: Stella,
  octo: Octo,
} as const satisfies Record<string, ComponentType<AvatarProps>>;

export type RegisteredShape = keyof typeof AVATAR_REGISTRY;

export interface AvatarSeedConfig {
  shape: ShapeName;
  color: string;
  expression: ExpressionKind;
  gloss: GlossKind;
  accessory: AccessoryKind;
  pattern: PatternKind;
  blush: boolean;
}

const SEED_PALETTE = [
  "#FF7F6B", // Coral
  "#6FCB8A", // Mint
  "#6AA6FF", // Sky
  "#FFC93C", // Amber
  "#B488F5", // Lavender
  "#3FC1C9", // Teal
  "#FF8FC2", // Pink
  "#FF9F43", // Tangerine
  "#8C9EFF", // Indigo
  "#B7D94C", // Lime
  "#7DD3FC", // Sky / Cloud (Nimbus)
  "#84CC16", // Pistachio / Bean (Bo)
  "#06B6D4", // Cyan / Dew
  "#4F46E5", // Royal / Aegis
  "#FACC15", // Sun / Stella
  "#8B5CF6", // Violet / Octo
  "#FB923C", // Peach / Mochi
];

/** FNV-1a 32-bit stable string hash (no Math.random). */
function fnv1a(str: string): number {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Deterministic avatar config derived from any seed string. */
export function avatarFromSeed(seed: string): AvatarSeedConfig {
  const h = fnv1a(seed);
  const shape = SHAPE_NAMES[h % SHAPE_NAMES.length];
  const color = SEED_PALETTE[(h >> 4) % SEED_PALETTE.length];

  const expressions: ExpressionKind[] = [
    "default",
    "happy",
    "thinking",
    "sleeping",
    "error",
  ];
  const expression = expressions[(h >> 8) % expressions.length];

  const glossModes: GlossKind[] = ["plastic", "soft", "matte", "none"];
  const gloss = glossModes[(h >> 11) % glossModes.length];

  const accessories: AccessoryKind[] = [
    "none",
    "glasses",
    "headphones",
    "hat",
    "bow",
    "antenna",
    "badge",
  ];
  const accessory = accessories[(h >> 14) % accessories.length];

  const patterns: PatternKind[] = ["none", "stripes", "dots", "spots"];
  const pattern = patterns[(h >> 17) % patterns.length];

  const blush = ((h >> 20) & 1) === 1;

  return { shape, color, expression, gloss, accessory, pattern, blush };
}

export interface AvatarSerializableConfig {
  shape?: RegisteredShape;
  eyes?: EyeKind;
  mouth?: MouthKind;
  expression?: ExpressionKind;
  color?: string;
  accessory?: AccessoryKind;
  pattern?: PatternKind;
  gloss?: GlossKind;
  blush?: boolean;
}

/** Serialize an avatar config to a compact, URL-safe string like "egg.sleepy.smile.FF9F43". */
export function serializeAvatar(config: AvatarSerializableConfig): string {
  const shape = config.shape ?? "circle";
  const eyes = config.eyes ?? "dot";
  const mouth = config.mouth ?? "smile";
  const color = (config.color ?? "#FF7F6B").replace("#", "").toUpperCase();
  const parts: string[] = [shape, eyes, mouth, color];

  if (config.accessory && config.accessory !== "none") {
    parts.push(config.accessory);
  }
  if (config.pattern && config.pattern !== "none") {
    parts.push(config.pattern);
  }
  if (config.gloss && config.gloss !== "plastic") {
    parts.push(config.gloss);
  }
  if (config.blush) {
    parts.push("blush");
  }

  return parts.join(".");
}

/** Parse a compact avatar string like "egg.sleepy.smile.FF9F43" with safe fallback. */
export function parseAvatar(raw: string): AvatarProps & { shape: RegisteredShape } {
  const fallback: AvatarProps & { shape: RegisteredShape } = {
    shape: "circle",
    eyes: "dot",
    mouth: "smile",
    color: "#FF7F6B",
  };

  if (!raw || typeof raw !== "string") return fallback;
  const parts = raw.split(".").map((s) => s.trim().toLowerCase());
  if (parts.length === 0) return fallback;

  const shapeCandidate = parts[0] as RegisteredShape;
  const shape = shapeCandidate in AVATAR_REGISTRY ? shapeCandidate : "circle";

  const result: AvatarProps & { shape: RegisteredShape } = { shape };

  if (parts.length >= 4) {
    const eyeCandidate = parts[1] as EyeKind;
    if (
      ["dot", "wide", "happy", "sleepy", "wink", "cross", "squint"].includes(
        eyeCandidate,
      )
    ) {
      result.eyes = eyeCandidate;
    }

    const mouthCandidate = parts[2] as MouthKind;
    if (
      ["smile", "flat", "o", "smirk", "grin", "frown", "wavy"].includes(
        mouthCandidate,
      )
    ) {
      result.mouth = mouthCandidate;
    }

    const hexCandidate = parts[3];
    if (/^[0-9a-f]{3,6}$/i.test(hexCandidate)) {
      result.color = `#${hexCandidate.toUpperCase()}`;
    }

    for (let i = 4; i < parts.length; i++) {
      const p = parts[i];
      if (
        ["glasses", "headphones", "hat", "bow", "antenna", "badge"].includes(p)
      ) {
        result.accessory = p as AccessoryKind;
      } else if (["stripes", "dots", "spots"].includes(p)) {
        result.pattern = p as PatternKind;
      } else if (["soft", "matte", "none"].includes(p)) {
        result.gloss = p as GlossKind;
      } else if (p === "blush") {
        result.blush = true;
      }
    }
  } else if (parts.length >= 2) {
    for (let i = 1; i < parts.length; i++) {
      const p = parts[i];
      if (/^[0-9a-f]{3,6}$/i.test(p)) {
        result.color = `#${p.toUpperCase()}`;
      } else if (
        ["default", "happy", "thinking", "sleeping", "error"].includes(p)
      ) {
        result.expression = p as ExpressionKind;
      }
    }
  }

  return result;
}

export type GenericAvatarProps = AvatarProps & {
  /** The avatar shape to render. Must be one of the 20 registered shapes or avatar names. */
  shape?: RegisteredShape;
  /** Optional seed string to derive a deterministic avatar look (e.g. "agent-42"). */
  seed?: string;
};

/**
 * Generic Avatar component supporting dynamic shape switching and seed-based generation.
 *
 * @example
 * <Avatar shape="egg" color="#FF9F43" />
 * <Avatar seed="agent-42" size={96} />
 */
export const Avatar = forwardRef<SVGSVGElement, GenericAvatarProps>(
  function Avatar({ shape, seed, ...props }, ref) {
    const seedConfig = seed ? avatarFromSeed(seed) : undefined;
    const selectedShape = shape ?? seedConfig?.shape ?? "circle";
    const Component = AVATAR_REGISTRY[selectedShape] ?? Pip;

    const resolvedProps: AvatarProps = {
      color: props.color ?? seedConfig?.color,
      expression: props.expression ?? seedConfig?.expression,
      gloss: props.gloss ?? seedConfig?.gloss,
      accessory: props.accessory ?? seedConfig?.accessory,
      pattern: props.pattern ?? seedConfig?.pattern,
      blush: props.blush ?? seedConfig?.blush,
      ...props,
    };

    return <Component ref={ref} {...resolvedProps} />;
  },
);
