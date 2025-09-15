import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const glowVariants = cva(
    "absolute isolate  opacity-65 contain-strict block rounded-full", // base styles
    {
        variants: {
            variant: {
                primary:
                    "bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(220,100%,85%,.08)_0,hsla(220,100%,55%,.02)_50%,hsla(220,100%,45%,0)_80%)]",
                secondary:
                    "bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(160,100%,85%,.08)_0,hsla(160,100%,55%,.02)_50%,hsla(160,100%,45%,0)_80%)]",
                accent:
                    "bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(300,100%,85%,.08)_0,hsla(300,100%,55%,.02)_50%,hsla(300,100%,45%,0)_80%)]",
            },
            size: {
                sm: "w-40 h-40",
                md: "w-80 h-80",
                lg: "w-140 h-320",
            },
            position: {
                left: "left-0 top-0 -translate-x-1/4 -translate-y-1/4 -rotate-45",
                right: "right-0 top-0 translate-x-1/4 -translate-y-1/4 rotate-45",
                center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
            },
        },
        defaultVariants: {
            variant: "primary",
            size: "lg",
            position: "left",
        },
    }
);

export interface BackgroundGlowProps
    extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof glowVariants> { }

export const BackgroundGlow: React.FC<BackgroundGlowProps> = ({
    className,
    variant,
    size,
    position,
    ...props
}) => {
    return (
        <div aria-hidden {...props}>
            <div className={cn(glowVariants({ variant, size, position, className }))} />
        </div>
    );
};
