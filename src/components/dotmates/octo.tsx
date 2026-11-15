import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { octagon } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: octagon(),
  defaultColor: "#8B5CF6",
  face: { eyes: "wide", mouth: "o", dy: 0 },
  gloss: { cx: -26, cy: -36, rx: 18, ry: 10, rotate: -30 },
  bounce: { cy: 62, rx: 50 },
  anchors: { top: [0, -68], left: [-64, 0], right: [64, 0], chest: [0, 36], eyeLine: -6 },
};

/** Octo: smart octagon avatar. Accepts any <svg> prop plus size, title and color. */
export const Octo = forwardRef<SVGSVGElement, AvatarProps>(function Octo(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
