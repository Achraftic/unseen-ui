import { forwardRef } from "react";
import { AvatarBase } from "./AvatarBase";
import type { AvatarConfig } from "./AvatarBase";
import { egg } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: egg(124, 144),
  defaultColor: "#FF9F43",
  face: { eyes: "sleepy", mouth: "smile", dy: 6 },
  gloss: { cx: -26, cy: -36, rx: 11, ry: 20, rotate: 22 },
  bounce: { cy: 64, rx: 44 },
};

/** Rex: egg avatar. Accepts any <svg> prop plus size, title and color. */
export const Rex = forwardRef<SVGSVGElement, AvatarProps>(function Rex(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
