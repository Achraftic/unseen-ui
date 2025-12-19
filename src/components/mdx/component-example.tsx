import { Tabs, Tab } from "fumadocs-ui/components/tabs";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { highlight } from "fumadocs-core/highlight";
import fs from "node:fs/promises";
import path from "node:path";
import { ReactNode } from "react";

interface ComponentExampleProps {
  preview: ReactNode;
  src: string;
}

export async function ComponentExample({
  preview,
  src,
}: ComponentExampleProps) {
  //   const filePath = path.join(process.cwd(), src);
  const code = await fs.readFile("src/components/ui/" + src, "utf-8");

  const rendered = await highlight(code, {
    lang: "tsx",
    themes: {
      light: "github-light",
      dark: "github-dark",
    },
  });

  return (
    <Tabs defaultValue="preview" items={["Preview", "Code"]}>
      <Tab value="preview">
        <div className="flex min-h-[350px] w-full justify-center items-center p-10 border rounded-lg bg-background">
          {preview}
        </div>
      </Tab>
      <Tab value="code">
        <CodeBlock>
          <Pre>{rendered}</Pre>
        </CodeBlock>
      </Tab>
    </Tabs>
  );
}
