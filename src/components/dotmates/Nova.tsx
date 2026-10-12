import { forwardRef } from "react";
import { AvatarBase } from "./AvatarBase";
import type { AvatarConfig } from "./AvatarBase";
import { flower } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: flower(6, 58, 9),
  defaultColor: "#FF8FC2",
  face: { eyes: "happy", mouth: "smile", dy: 0 },
  gloss: { cx: -26, cy: -36, rx: 20, ry: 10, rotate: -35 },
  bounce: { cy: 56, rx: 46 },
};

/** Nova: six-lobed flower avatar. Accepts any <svg> prop plus size, title and color. */
export const Nova = forwardRef<SVGSVGElement, AvatarProps>(function Nova(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
