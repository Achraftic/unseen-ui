import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { bean } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: bean(),
  defaultColor: "#84CC16",
  face: { eyes: "wink", mouth: "smirk", dy: 4 },
  gloss: { cx: -18, cy: -34, rx: 12, ry: 16, rotate: -15 },
  bounce: { cy: 58, rx: 44 },
  anchors: { top: [-6, -60], left: [-52, 10], right: [50, 10], chest: [0, 36], eyeLine: -2 },
};

/** Bo: quirky asymmetric bean avatar. Accepts any <svg> prop plus size, title and color. */
export const Bo = forwardRef<SVGSVGElement, AvatarProps>(function Bo(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
