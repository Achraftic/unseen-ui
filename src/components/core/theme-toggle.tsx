"use client";

import * as React from "react";
import { Airplay, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const full = [["light", Sun] as const, ["dark", Moon] as const, ["system", Airplay] as const];

export function ThemeToggle({
  className,
  mode = "light-dark",
}: {
  className?: string;
  mode?: "light-dark" | "light-dark-system";
}) {
  const { setTheme, theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="size-8 rounded-md" />;
  }

  if (mode === "light-dark") {
    const isDark = resolvedTheme === "dark";

    return (
      <Button
        variant="outline"
        size="icon"
        className={cn("size-8 rounded-lg", className)}
        aria-label="Toggle Theme"
        onClick={() => setTheme(isDark ? "light" : "dark")}>
        {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border p-1",
        className,
      )}>
      {full.map(([key, Icon]) => (
        <Button
          key={key}
          variant={theme === key ? "secondary" : "ghost"}
          size="icon"
          className="size-7 rounded-full"
          aria-label={key}
          onClick={() => setTheme(key)}>
          <Icon className="size-3.5" />
        </Button>
      ))}
    </div>
  );
}
