import { forwardRef } from "react";
import { AvatarBase } from "./AvatarBase";
import type { AvatarConfig } from "./AvatarBase";
import { circle } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: circle(64),
  defaultColor: "#FF7F6B",
  face: { eyes: "dot", mouth: "smile", dy: 0 },
  gloss: { cx: -24, cy: -34, rx: 20, ry: 10, rotate: -35 },
  bounce: { cy: 60, rx: 52 },
};

/** Pip: round ball avatar. Accepts any <svg> prop plus size, title and color. */
export const Pip = forwardRef<SVGSVGElement, AvatarProps>(function Pip(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
