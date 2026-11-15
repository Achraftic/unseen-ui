import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { regularPolygon } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: regularPolygon(6, 72, 0.22),
  defaultColor: "#3FC1C9",
  face: { eyes: "wide", mouth: "smile", dy: 0 },
  gloss: { cx: -28, cy: -40, rx: 20, ry: 10, rotate: -35 },
  bounce: { cy: 58, rx: 46 },
  anchors: { top: [0, -72], left: [-60, 0], right: [60, 0], chest: [0, 36], eyeLine: -6 },
};

/** Kai: rounded hexagon avatar. Accepts any <svg> prop plus size, title and color. */
export const Kai = forwardRef<SVGSVGElement, AvatarProps>(function Kai(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
