import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { mochi } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: mochi(),
  defaultColor: "#FB923C",
  face: { eyes: "dot", mouth: "o", dy: 8 },
  gloss: { cx: -24, cy: -32, rx: 18, ry: 10, rotate: -25 },
  bounce: { cy: 62, rx: 50 },
  anchors: { top: [0, -56], left: [-58, 6], right: [58, 6], chest: [0, 38], eyeLine: 2 },
};

/** Mochi: bear/cat eared mochi avatar. Accepts any <svg> prop plus size, title and color. */
export const Mochi = forwardRef<SVGSVGElement, AvatarProps>(function Mochi(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
