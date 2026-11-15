import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { shield } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: shield(),
  defaultColor: "#4F46E5",
  face: { eyes: "dot", mouth: "flat", dy: -2 },
  gloss: { cx: -28, cy: -36, rx: 18, ry: 10, rotate: -25 },
  bounce: { cy: 60, rx: 42 },
  anchors: { top: [0, -64], left: [-58, 0], right: [58, 0], chest: [0, 34], eyeLine: -8 },
};

/** Aegis: security shield avatar. Accepts any <svg> prop plus size, title and color. */
export const Aegis = forwardRef<SVGSVGElement, AvatarProps>(function Aegis(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
