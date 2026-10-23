"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import MetallicPaint from "@/components/ui/custom/metallic-paint";
import { cn } from "@/lib/utils";

/**
 * Transparent SVG rounded rectangle with black fill for the Poisson depth solver.
 * Aspect ratio (340x100 = 3.4) accurately matches the button plate dimensions
 * so the metallic fluid flows seamlessly across all four edges and corners without cutoff.
 */
export const BUTTON_OUTLINE_SVG_DATA_URI =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='340'%20height='100'%20viewBox='0%200%20340%20100'%3E%3Crect%20width='340'%20height='100'%20rx='24'%20fill='black'/%3E%3C/svg%3E";

export interface MetallicButtonOutlineProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly speed?: number;
  readonly scale?: number;
}

export function MetallicButtonOutline({
  children,
  className = "",
  speed = 0.85,
  scale = 1.08,
}: MetallicButtonOutlineProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";

  return (
    <div
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-md p-[2px] transition-all duration-200 hover:brightness-105 active:scale-[0.98]",
        "[&_[data-slot=button]]:rounded-[inherit] [&_[data-slot=button]]:border-0 [&_[data-slot=button]]:shadow-none",
        className,
      )}>
      {/* Background Liquid Metallic Paint Shader - Acts as the animated metallic outline/ring */}
      <div className="pointer-events-none absolute inset-0 size-full overflow-hidden rounded-[inherit]">
        {mounted && (
          <MetallicPaint
            imageSrc={BUTTON_OUTLINE_SVG_DATA_URI}
            color="#ffffff"
            edgeBend={0.8}
            density={2}
            softness={0.1}
            dispersion={0.35}
            distortion={0.06}
            speed={speed}
            scale={scale}
            mouseTilt={0.6}
            lightMode={isLight}
            className="size-full"
          />
        )}
      </div>

      {/* Button content sitting inside the metallic ring */}
      <div className="relative z-10 flex size-full items-center justify-center overflow-hidden rounded-[inherit]">
        {children}
      </div>
    </div>
  );
}

export default MetallicButtonOutline;
