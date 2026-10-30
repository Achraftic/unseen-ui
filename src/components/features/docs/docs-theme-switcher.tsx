"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function DocsThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div aria-hidden="true" className="h-8 w-[5.5rem]" />;
  }

  return (
    <Tabs value={theme ?? "system"} onValueChange={setTheme}>
      <TabsList aria-label="Color theme" className="py-0 h-8!">
        <TabsTrigger
          value="light"
          aria-label="Light theme"
          title="Light"
          className="size-6 flex-none p-0! shadow-none">
          <Sun className="size-3" aria-hidden="true" />
        </TabsTrigger>
        <TabsTrigger
          value="dark"
          aria-label="Dark theme"
          title="Dark"
          className="size-6 flex-none p-0 shadow-none">
          <Moon className="size-3" aria-hidden="true" />
        </TabsTrigger>
        <TabsTrigger
          value="system"
          aria-label="System theme"
          title="System"
          className="size-6 flex-none p-0 shadow-none">
          <Monitor className="size-3" aria-hidden="true" />
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
