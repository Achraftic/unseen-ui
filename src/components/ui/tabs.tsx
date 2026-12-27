"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "cn";
import { Tabs as TabsPrimitive } from "radix-ui";

const TAB_SPRING = {
  type: "spring",
  stiffness: 500,
  damping: 38,
  mass: 0.8,
} as const;

type TabsVariant = "default" | "line";

interface TabsContextValue {
  activeValue?: string;
  orientation: "horizontal" | "vertical";
  layoutId: string;
  variant: TabsVariant;
  setVariant: (variant: TabsVariant) => void;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

function Tabs({
  className,
  orientation = "horizontal",
  value,
  defaultValue,
  onValueChange,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  const layoutId = React.useId();
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const [variant, setVariant] = React.useState<TabsVariant>("default");

  const activeValue = value ?? uncontrolledValue;

  const handleValueChange = React.useCallback(
    (nextValue: string) => {
      if (value === undefined) {
        setUncontrolledValue(nextValue);
      }
      onValueChange?.(nextValue);
    },
    [value, onValueChange],
  );

  const contextValue = React.useMemo<TabsContextValue>(
    () => ({ activeValue, orientation, layoutId, variant, setVariant }),
    [activeValue, orientation, layoutId, variant],
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <TabsPrimitive.Root
        data-slot="tabs"
        data-orientation={orientation}
        orientation={orientation}
        value={value}
        defaultValue={defaultValue}
        onValueChange={handleValueChange}
        className={cn("group/tabs flex gap-2 data-[orientation=horizontal]:flex-col", className)}
        {...props}
      />
    </TabsContext.Provider>
  );
}

const tabsListVariants = cva(
  "inset-control-shadow group/tabs-list text-muted-foreground inline-flex w-fit items-center justify-center rounded-md p-[3px] group-data-[orientation=horizontal]/tabs:h-9 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-accent dark:bg-card",
        line: "gap-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function TabsList({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>) {
  const ctx = React.useContext(TabsContext);
  const resolvedVariant: TabsVariant = variant ?? "default";

  React.useEffect(() => {
    ctx?.setVariant(resolvedVariant);
  }, [ctx, resolvedVariant]);

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={resolvedVariant}
      className={cn(tabsListVariants({ variant: resolvedVariant }), className)}
      {...props}
    />
  );
}

function TabsTrigger({
  className,
  children,
  value,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const ctx = React.useContext(TabsContext);
  const prefersReducedMotion = useReducedMotion();
  const isActive = ctx?.activeValue === value;
  const isLine = ctx?.variant === "line";

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      value={value}
      className={cn(
        "relative isolate inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5",
        "rounded-sm border border-transparent px-2 py-1",
        "text-xs font-medium whitespace-nowrap",
        "transition-colors outline-none",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "disabled:pointer-events-none disabled:opacity-50",
        "group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start",
        "text-muted-foreground hover:text-foreground",
        "data-[state=active]:text-foreground dark:data-[state=active]:text-card-foreground",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[0px]",
        className,
      )}
      {...props}>
      {isActive && ctx && (
        <motion.span
          layoutId={`${ctx.layoutId}-indicator`}
          aria-hidden="true"
          transition={prefersReducedMotion ? { duration: 0 } : TAB_SPRING}
          className={cn(
            "pointer-events-none absolute -z-10",
            isLine
              ? ctx.orientation === "vertical"
                ? "bg-foreground inset-y-0 -right-1 w-0.5 rounded-full"
                : "bg-foreground inset-x-0 bottom-[-5px] h-0.5 rounded-full"
              : "bg-background inset-control-shadow dark:border-border dark:bg-accent-strong inset-0 rounded-sm border border-transparent shadow-xs dark:shadow-sm",
          )}
        />
      )}
      {children}
    </TabsPrimitive.Trigger>
  );
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        "focus-visible:ring-ring flex-1 outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        className,
      )}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
