"use client";

import { CodeSnippet } from "./code-snippet";

export interface BlockCodePanelProps {
  readonly code: string;
  readonly codeHtml?: string;
  readonly className?: string;
}

export function BlockCodePanel({ code, codeHtml, className = "" }: BlockCodePanelProps) {
  return <CodeSnippet code={code} codeHtml={codeHtml} className={className} />;
}

export default BlockCodePanel;
