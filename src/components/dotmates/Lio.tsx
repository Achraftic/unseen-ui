import { forwardRef } from "react";
import { AvatarBase } from "./AvatarBase";
import type { AvatarConfig } from "./AvatarBase";
import { roundedRect } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: roundedRect(144, 104, 52),
  defaultColor: "#8C9EFF",
  face: { eyes: "dot", mouth: "flat", dy: 0 },
  gloss: { cx: -40, cy: -30, rx: 26, ry: 10, rotate: -12 },
  bounce: { cy: 48, rx: 58 },
};

/** Lio: wide pill avatar. Accepts any <svg> prop plus size, title and color. */
export const Lio = forwardRef<SVGSVGElement, AvatarProps>(function Lio(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
