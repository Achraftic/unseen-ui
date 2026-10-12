import { forwardRef } from "react";
import { AvatarBase } from "./AvatarBase";
import type { AvatarConfig } from "./AvatarBase";
import { regularPolygon } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: regularPolygon(3, 80, 0.3),
  defaultColor: "#FFC93C",
  face: { eyes: "wink", mouth: "smirk", dy: 18 },
  gloss: { cx: -10, cy: -34, rx: 10, ry: 18, rotate: 25 },
  bounce: { cy: 56, rx: 56 },
};

/** Otto: rounded triangle avatar. Accepts any <svg> prop plus size, title and color. */
export const Otto = forwardRef<SVGSVGElement, AvatarProps>(function Otto(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
