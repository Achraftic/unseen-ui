import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { egg } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: egg(124, 144),
  defaultColor: "#FF9F43",
  face: { eyes: "sleepy", mouth: "smile", dy: 6 },
  gloss: { cx: -20, cy: -30, rx: 10, ry: 16, rotate: 20 },
  bounce: { cy: 64, rx: 44 },
  anchors: { top: [0, -72], left: [-60, 10], right: [60, 10], chest: [0, 38], eyeLine: 0 },
};

/** Rex: egg avatar. Accepts any <svg> prop plus size, title and color. */
export const Rex = forwardRef<SVGSVGElement, AvatarProps>(function Rex(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
