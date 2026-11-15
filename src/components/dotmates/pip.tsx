import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { circle } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: circle(64),
  defaultColor: "#FF7F6B",
  face: { eyes: "dot", mouth: "smile", dy: 0 },
  gloss: { cx: -24, cy: -34, rx: 20, ry: 10, rotate: -35 },
  bounce: { cy: 60, rx: 52 },
  anchors: { top: [0, -64], left: [-62, 0], right: [62, 0], chest: [0, 36], eyeLine: -6 },
};

/** Pip: round ball avatar. Accepts any <svg> prop plus size, title and color. */
export const Pip = forwardRef<SVGSVGElement, AvatarProps>(function Pip(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
