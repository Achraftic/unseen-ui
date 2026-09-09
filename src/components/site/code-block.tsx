import { codeToHtml } from "shiki";

interface CodeBlockProps {
  code: string;
  lang?: string;
  className?: string;
}

export async function CodeBlock({
  code,
  lang = "tsx",
  className = "",
}: CodeBlockProps) {
  const html = await codeToHtml(code.trim(), {
    lang,
    themes: {
      light: "github-light",
      dark: "github-dark-default",
    },
    defaultColor: false,
  });

  return (
    <div
      className={`overflow-x-auto p-4 text-xs font-mono leading-relaxed [&_pre]:bg-transparent! [&_code]:bg-transparent! ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
