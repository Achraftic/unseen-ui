import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { arch } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: arch(128, 136, 12),
  defaultColor: "#B7D94C",
  face: { eyes: "dot", mouth: "smirk", dy: 8 },
  gloss: { cx: -34, cy: -34, rx: 22, ry: 10, rotate: -30 },
  bounce: { cy: 62, rx: 52 },
  anchors: { top: [0, -68], left: [-62, 8], right: [62, 8], chest: [0, 38], eyeLine: 2 },
};

/** Zuri: arch avatar. Accepts any <svg> prop plus size, title and color. */
export const Zuri = forwardRef<SVGSVGElement, AvatarProps>(function Zuri(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
