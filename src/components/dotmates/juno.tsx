import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { roundedRect } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: roundedRect(100, 140, 50),
  defaultColor: "#6AA6FF",
  face: { eyes: "wide", mouth: "o", dy: -10 },
  gloss: { cx: -18, cy: -46, rx: 12, ry: 18, rotate: -12 },
  bounce: { cy: 66, rx: 42 },
  anchors: { top: [0, -70], left: [-50, -10], right: [50, -10], chest: [0, 34], eyeLine: -16 },
};

/** Juno: tall capsule avatar. Accepts any <svg> prop plus size, title and color. */
export const Juno = forwardRef<SVGSVGElement, AvatarProps>(function Juno(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
