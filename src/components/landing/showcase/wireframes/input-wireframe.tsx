import { WireframeLayout } from "./wireframe-layout";

export function InputWireframe() {
  return (
    <WireframeLayout>
      <div className="space-y-1">
        <div className="h-2 w-10 rounded bg-primary/70" />
        <div className="flex h-8 w-full items-center gap-2 rounded-md border border-border bg-background px-2.5">
          <div className="size-3 shrink-0 rounded-full bg-primary/50" />
          <div className="h-2 w-24 rounded bg-muted-foreground/30" />
        </div>
      </div>
    </WireframeLayout>
  );
}
