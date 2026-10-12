import type { ComponentPropsWithoutRef } from "react";

export type EyeKind = "dot" | "wide" | "happy" | "sleepy" | "wink";
export type MouthKind = "smile" | "flat" | "o" | "smirk" | "grin";

export type AvatarFace = {
  eyes?: EyeKind;
  mouth?: MouthKind;
  dy?: number;
};

export type AvatarProps = Omit<ComponentPropsWithoutRef<"svg">, "color" | "title"> & {
  /** Rendered width and height. Number = px, string = any CSS length. Default 64. */
  size?: number | string;
  /** Accessible title. If omitted the avatar is treated as decorative (aria-hidden). */
  title?: string;
  /** Body color as a hex string (#rgb or #rrggbb). Shading is derived from it. */
  color?: string;
  /** Optional expression overrides for eyes and mouth. */
  face?: AvatarFace;
};

