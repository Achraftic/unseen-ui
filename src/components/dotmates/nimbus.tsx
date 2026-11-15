import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { cloud } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: cloud(),
  defaultColor: "#7DD3FC",
  face: { eyes: "sleepy", mouth: "smile", dy: 10 },
  gloss: { cx: -28, cy: -28, rx: 11, ry: 6, rotate: -25 },
  bounce: { cy: 46, rx: 50 },
  anchors: { top: [14, -50], left: [-64, 18], right: [64, 18], chest: [0, 32], eyeLine: 4 },
};

/** Nimbus: calm thinking cloud avatar. Accepts any <svg> prop plus size, title and color. */
export const Nimbus = forwardRef<SVGSVGElement, AvatarProps>(function Nimbus(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
