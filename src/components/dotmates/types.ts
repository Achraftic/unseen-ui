import type { ComponentPropsWithoutRef } from "react";

export type EyeKind = "dot" | "wide" | "happy" | "sleepy" | "wink" | "cross" | "squint";

export type MouthKind = "smile" | "flat" | "o" | "smirk" | "grin" | "frown" | "wavy";

export type ExpressionKind = "default" | "happy" | "thinking" | "sleeping" | "error";

export type GlossKind = "plastic" | "soft" | "matte" | "none";

export type AccessoryKind = "none" | "glasses" | "headphones" | "hat" | "bow" | "antenna" | "badge";

export type PatternKind = "none" | "stripes" | "dots" | "spots";

export type AvatarFace = {
  eyes?: EyeKind;
  mouth?: MouthKind;
  dy?: number;
};

export type AvatarAnchors = {
  /** Top-most point for hat / antenna, e.g. [0, -62] */
  top?: readonly [number, number];
  /** Vertical center line for eyes, default 0 (adjusted by face dy) */
  eyeLine?: number;
  /** Left side point for headphones, e.g. [-58, 0] */
  left?: readonly [number, number];
  /** Right side point for headphones, e.g. [58, 0] */
  right?: readonly [number, number];
  /** Chest / collar position for badge or bow, e.g. [0, 36] */
  chest?: readonly [number, number];
};

export type AvatarProps = Omit<ComponentPropsWithoutRef<"svg">, "color" | "title" | "seed"> & {
  /** Optional seed string to derive a deterministic avatar look (e.g. "agent-42"). */
  seed?: string;
  /** Rendered width and height. Number = px, string = any CSS length. Default 64. */
  size?: number | string;
  /** Accessible title. If omitted the avatar is treated as decorative (aria-hidden). */
  title?: string;
  /** Body color as a hex string (#rgb or #rrggbb). Shading is derived from it. */
  color?: string;
  /** Optional expression overrides for eyes and mouth. */
  face?: AvatarFace;
  /** Expression preset: swaps eyes and mouth. */
  expression?: ExpressionKind;
  /** Individual eye override. Takes precedence over expression preset. */
  eyes?: EyeKind;
  /** Individual mouth override. Takes precedence over expression preset. */
  mouth?: MouthKind;
  /** Whether to render soft blush cheeks following face dy. */
  blush?: boolean;
  /** Shading style: "plastic" (default) | "soft" | "matte" | "none". */
  gloss?: GlossKind;
  /** Wearable accessory: "none" | "glasses" | "headphones" | "hat" | "bow" | "antenna" | "badge". */
  accessory?: AccessoryKind;
  /** Texture pattern drawn inside shape clipPath: "none" | "stripes" | "dots" | "spots". */
  pattern?: PatternKind;
  /** Sticker outline around the avatar shape (boolean or stroke width in px). */
  outline?: boolean | number;
  /** Custom ink color for the face (default "#1A1A1A"). */
  ink?: string;
  /** Custom body gradient override: single hex or [highlight, shadow] tuple. */
  gradient?: string | readonly [string, string] | [string, string];
  /** Whether the avatar's face is animated with smooth blinking and idle breathing. Default false. */
  animated?: boolean;
};
