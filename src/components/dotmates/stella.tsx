import { forwardRef } from "react";
import { AvatarBase } from "./avatar-base";
import type { AvatarConfig } from "./avatar-base";
import { starBlob } from "./shapes";
import type { AvatarProps } from "./types";

const config: AvatarConfig = {
  shape: starBlob(),
  defaultColor: "#FACC15",
  face: { eyes: "happy", mouth: "grin", dy: 0 },
  gloss: { cx: -18, cy: -26, rx: 12, ry: 8, rotate: -30 },
  bounce: { cy: 52, rx: 46 },
  anchors: { top: [0, -68], left: [-62, 0], right: [62, 0], chest: [0, 32], eyeLine: -6 },
};

/** Stella: radiant star avatar. Accepts any <svg> prop plus size, title and color. */
export const Stella = forwardRef<SVGSVGElement, AvatarProps>(function Stella(props, ref) {
  return <AvatarBase ref={ref} config={config} {...props} />;
});
