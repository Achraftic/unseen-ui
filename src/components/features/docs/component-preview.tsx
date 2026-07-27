import fs from "node:fs/promises";
import { highlight } from "fumadocs-core/highlight";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ComponentPreviewProps {
  name: string;
  children: ReactNode;
  align?: "center" | "start" | "end";
  code?: string;
  src?: string; // Path to source file relative to src/components/
  className?: string;
}

export async function ComponentPreview({
  name,
  children,
  className,
  align = "center",
  code,
  src,
}: ComponentPreviewProps) {
  const installCommand = `npx shadow-ui add ${name}`;

  // Highlight install command with vibrant light/dark themes
  const renderedInstall = await highlight(installCommand, {
    lang: "bash",
    themes: {
      light: "vitesse-light",
      dark: "vitesse-dark",
    },
  });

  // Highlight usage code if provided
  let renderedCode: ReactNode = null;
  if (code) {
    renderedCode = await highlight(code, {
      lang: "tsx",
      themes: {
        light: "vitesse-light",
        dark: "vitesse-dark",
      },
    });
  }

  // Read and highlight source file if provided
  let renderedSource: ReactNode = null;
  if (src) {
    try {
      const sourceCode = await fs.readFile(`src/components/${src}`, "utf-8");
      renderedSource = await highlight(sourceCode, {
        lang: "tsx",
        themes: {
          light: "vitesse-light",
          dark: "vitesse-dark",
        },
      });
    } catch (error) {
      console.error(`Failed to read source file: src/components/${src}`, error);
    }
  }

  // Determine which tabs to show
  const hasTabs = code || src;
  const tabItems: string[] = ["Preview"];
  if (code) tabItems.push("Code");
  if (src) tabItems.push("Source");

  return (
    <div className={cn("group relative my-4 flex flex-col space-y-2", className)}>
      <CodeBlock keepBackground className="[&_pre]:!bg-transparent [&_.shiki]:!bg-transparent">
        <Pre>{renderedInstall}</Pre>
      </CodeBlock>

      {hasTabs ? (
        <Tabs defaultValue="preview" items={tabItems}>
          <Tab value="preview">
            <div
              className={cn(
                "preview flex min-h-87.5 w-full justify-center rounded-xl border bg-background p-10 ring-offset-background",
                {
                  "items-center": align === "center",
                  "items-start": align === "start",
                  "items-end": align === "end",
                },
              )}>
              {children}
            </div>
          </Tab>
          {code && (
            <Tab value="code">
              <CodeBlock
                keepBackground
                className="[&_pre]:!bg-transparent [&_.shiki]:!bg-transparent">
                <Pre>{renderedCode}</Pre>
              </CodeBlock>
            </Tab>
          )}
          {src && (
            <Tab value="source">
              <CodeBlock
                keepBackground
                className="[&_pre]:!bg-transparent [&_.shiki]:!bg-transparent">
                <Pre>{renderedSource}</Pre>
              </CodeBlock>
            </Tab>
          )}
        </Tabs>
      ) : (
        <div
          className={cn(
            "preview flex min-h-87.5 w-full justify-center rounded-xl border bg-background p-10 ring-offset-background",
            {
              "items-center": align === "center",
              "items-start": align === "start",
              "items-end": align === "end",
            },
          )}>
          {children}
        </div>
      )}
    </div>
  );
}
