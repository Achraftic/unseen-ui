"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import MetallicPaint, { type MetallicPaintProps } from "@/components/ui/custom/metallic-paint";
import { cn } from "@/lib/utils";

/**
 * Standard vector data URI for the UnseenUI logo.
 * Clean transparent SVG with black fill so the Poisson depth solver accurately extracts 3D contours.
 */
export const UNSEEN_LOGO_SVG_DATA_URI =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='100.21'%20height='108.89'%20viewBox='0%200%20100.21%20108.89'%20fill='black'%3E%3Cpath%20d='M53.71.72c-1.64-.96-3.66-.96-5.3,0l-25.19,14.74,49.26,28.78v58.27l25.13-14.7c1.61-.94,2.6-2.66,2.6-4.53V27.93L53.71.72Z'/%3E%3Cpath%20d='M23.27,30.91L0,44.28l36.57,21.36v43.25l23.22-13.35c1.19-.7,1.93-1.98,1.93-3.36v-41.08L27.2,30.91c-1.21-.71-2.72-.71-3.93,0Z'/%3E%3Cpolygon%20points='25.5%20100.82%2025.5%2071.64%20.56%2086.23%2025.5%20100.82'/%3E%3C/svg%3E";

export interface MetallicLogoProps extends Omit<MetallicPaintProps, "imageSrc"> {
  readonly imageSrc?: string;
}

export function MetallicLogo({
  imageSrc = UNSEEN_LOGO_SVG_DATA_URI,
  color = "#ffffff",
  edgeBend = 0.75,
  density = 2,
  softness = 0.1,
  dispersion = 0.35,
  distortion = 0.06,
  speed = 0.85,
  scale = 0.75,
  mouseTilt = 0.55,
  lightMode,
  className,
  style,
  ...props
}: MetallicLogoProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";
  const effectiveLightMode = lightMode ?? isLight;

  return (
    <div
      role="img"
      aria-label="UnseenUI Logo"
      className={cn("relative aspect-square select-none", className)}
      style={style}>
      <MetallicPaint
        imageSrc={imageSrc}
        color={color}
        edgeBend={edgeBend}
        density={density}
        softness={softness}
        dispersion={dispersion}
        distortion={distortion}
        speed={speed}
        scale={scale}
        mouseTilt={mouseTilt}
        lightMode={effectiveLightMode}
        className="h-full w-full"
        {...props}
      />
    </div>
  );
}

export default MetallicLogo;
