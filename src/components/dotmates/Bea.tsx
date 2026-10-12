import { forwardRef } from "react";
import { AvatarBase } from "./AvatarBase";
import type { AvatarConfig } from "./AvatarBase";
import { regularPolygon } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: regularPolygon(4, 78, 0.3),
  defaultColor: "#B488F5",
  face: { eyes: "happy", mouth: "grin", dy: 0 },
  gloss: { cx: -30, cy: -34, rx: 22, ry: 10, rotate: -45 },
  bounce: { cy: 72, rx: 48 },
};

/** Bea: rounded diamond avatar. Accepts any <svg> prop plus size, title and color. */
export const Bea = forwardRef<SVGSVGElement, AvatarProps>(function Bea(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
