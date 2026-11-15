import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { regularPolygon } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: regularPolygon(3, 80, 0.3),
  defaultColor: "#FFC93C",
  face: { eyes: "wink", mouth: "smirk", dy: 8 },
  gloss: { cx: -8, cy: -30, rx: 9, ry: 15, rotate: 22 },
  bounce: { cy: 56, rx: 56 },
  anchors: { top: [0, -78], left: [-52, 24], right: [52, 24], chest: [0, 36], eyeLine: 2 },
};

/** Otto: rounded triangle avatar. Accepts any <svg> prop plus size, title and color. */
export const Otto = forwardRef<SVGSVGElement, AvatarProps>(function Otto(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
