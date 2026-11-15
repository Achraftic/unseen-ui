import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { roundedRect } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: roundedRect(144, 104, 52),
  defaultColor: "#8C9EFF",
  face: { eyes: "dot", mouth: "flat", dy: 0 },
  gloss: { cx: -36, cy: -28, rx: 22, ry: 9, rotate: -12 },
  bounce: { cy: 48, rx: 58 },
  anchors: { top: [0, -52], left: [-70, 0], right: [70, 0], chest: [0, 32], eyeLine: -6 },
};

/** Lio: wide pill avatar. Accepts any <svg> prop plus size, title and color. */
export const Lio = forwardRef<SVGSVGElement, AvatarProps>(function Lio(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
