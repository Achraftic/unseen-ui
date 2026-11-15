import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { regularPolygon } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: regularPolygon(4, 78, 0.3),
  defaultColor: "#B488F5",
  face: { eyes: "happy", mouth: "grin", dy: 0 },
  gloss: { cx: -26, cy: -30, rx: 18, ry: 9, rotate: -45 },
  bounce: { cy: 72, rx: 48 },
  anchors: { top: [0, -78], left: [-66, 0], right: [66, 0], chest: [0, 36], eyeLine: -6 },
};

/** Bea: rounded diamond avatar. Accepts any <svg> prop plus size, title and color. */
export const Bea = forwardRef<SVGSVGElement, AvatarProps>(function Bea(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
