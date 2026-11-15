import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { flower } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: flower(6, 58, 9),
  defaultColor: "#FF8FC2",
  face: { eyes: "happy", mouth: "smile", dy: 0 },
  gloss: { cx: -18, cy: -26, rx: 15, ry: 8, rotate: -35 },
  bounce: { cy: 56, rx: 46 },
  anchors: { top: [0, -67], left: [-62, 0], right: [62, 0], chest: [0, 36], eyeLine: -6 },
};

/** Nova: six-lobed flower avatar. Accepts any <svg> prop plus size, title and color. */
export const Nova = forwardRef<SVGSVGElement, AvatarProps>(function Nova(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
