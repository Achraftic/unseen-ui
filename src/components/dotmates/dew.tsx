import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { teardrop } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: teardrop(),
  defaultColor: "#06B6D4",
  face: { eyes: "wide", mouth: "smile", dy: 10 },
  gloss: { cx: -14, cy: -24, rx: 12, ry: 18, rotate: -15 },
  bounce: { cy: 60, rx: 48 },
  anchors: { top: [0, -64], left: [-54, 14], right: [54, 14], chest: [0, 42], eyeLine: 4 },
};

/** Dew: messenger teardrop avatar. Accepts any <svg> prop plus size, title and color. */
export const Dew = forwardRef<SVGSVGElement, AvatarProps>(function Dew(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
