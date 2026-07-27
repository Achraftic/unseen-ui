import fs from "node:fs/promises";
import { highlight } from "fumadocs-core/highlight";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ComponentExampleProps {
  preview: ReactNode;
  src: string;
  className?: string;
}

export async function ComponentExample({ preview, src, className }: ComponentExampleProps) {
  const code = await fs.readFile(`src/components/ui/${src}`, "utf-8");

  const rendered = await highlight(code, {
    lang: "tsx",
    themes: {
      light: "vitesse-light",
      dark: "vitesse-dark",
    },
  });

  return (
    <Tabs defaultValue="preview" items={["Preview", "Code"]}>
      <Tab value="preview">
        <div
          className={cn(
            "flex min-h-87.5 w-full items-center justify-center rounded-lg bg-background p-10",
            className,
          )}>
          {preview}
        </div>
      </Tab>
      <Tab value="code">
        <CodeBlock keepBackground className="[&_pre]:!bg-transparent [&_.shiki]:!bg-transparent">
          <Pre>{rendered}</Pre>
        </CodeBlock>
      </Tab>
    </Tabs>
  );
}
