import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { roundedRect } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: roundedRect(124, 124, 40),
  defaultColor: "#6FCB8A",
  face: { eyes: "sleepy", mouth: "flat", dy: 2 },
  gloss: { cx: -30, cy: -42, rx: 22, ry: 10, rotate: -30 },
  bounce: { cy: 58, rx: 52 },
  anchors: { top: [0, -62], left: [-62, 0], right: [62, 0], chest: [0, 36], eyeLine: -4 },
};

/** Moss: soft squircle avatar. Accepts any <svg> prop plus size, title and color. */
export const Moss = forwardRef<SVGSVGElement, AvatarProps>(function Moss(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
