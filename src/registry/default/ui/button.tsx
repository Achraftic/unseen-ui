import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive cursor-pointer",
    {
        variants: {
            variant: {
                default:
                    "bg-primary text-primary-foreground   shadow-primary/20 shadow-xl hover:shadow-primary/40 dark:bg-primary/60 dark:shadow-primary/40 dark:hover:bg-primary/80 dark:hover:shadow-primary/40",
                destructive:
                    "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
                outline:
                    "border shadow-xs  text-foreground border-input/60  hover:border-input  dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
                secondary:
                    "bg-secondary/50 text-secondary-foreground shadow-xs hover:bg-secondary/70 hover:text-secondary-foreground",
                ghost:
                    "hover:bg-secondary/50 dark:hover:bg-accent/50 ",
                link: "  bg-gradient-to-b from-foreground/65  to-foreground scale-100 active:scale-95 active:shadow-inner focus:scale-100 inset-shadow-sm inset-shadow-background  font-light   rounded-full   text-background shadow-xl shadow-muted-foreground/60 ",


                card: "border-white/30 bg-primary/90 shadow rounded-full text-primary-foreground  hover:bg-primary",
                normal: "bg-foreground ring ring-background/20   text-background",
                glass: " tech-item bg-gradient-to-l from-muted/50 inset-shadow-sm inset-shadow-muted-foreground/35  to-background inline-flex gap-2 rounded-3xl px-5 py-2.5 items-center font-medium text-foregroundshadow-sm hover:shadow-md transition backdrop-blur"
            },
            size: {
                default: "h-9 px-4 py-2 has-[>svg]:px-3",
                sm: "h-8 rounded-md gap-1.5 text-xs px-3 has-[>svg]:px-2.5",
                lg: "h-10 rounded-md px-6 has-[>svg]:px-4",

                xl: "h-12 rounded-md px-7 has-[>svg]:px-8 text-base max-md:h-11  max-md:text-sm",
                icon: "size-8",
            },

        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

function Button({
    className,
    variant,
    size,
    asChild = false,
    ...props
}: React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean
    }) {
    const Comp = asChild ? Slot : "button"

    return (
        <Comp
            data-slot="button"
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    )
}

export { Button, buttonVariants }