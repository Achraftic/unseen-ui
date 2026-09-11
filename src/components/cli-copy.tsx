import { Button } from "./ui/button";
import { Copy } from "lucide-react";
import type { BlockData } from "@/lib/registry";

export default function CliCopy({ block }: { block: BlockData }) {
  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
  };
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => copy(block.name)}
      className="size-7 rounded-md text-muted-foreground hover:text-foreground"
      title="Copy CLI command">
      <Copy className="size-3.5" />
      <span className="sr-only">Copy CLI command</span>
    </Button>
  );
}
