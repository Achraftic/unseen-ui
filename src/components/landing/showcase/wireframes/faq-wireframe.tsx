import { WireframeLayout } from "./wireframe-layout";

export function FaqWireframe() {
  return (
    <WireframeLayout>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between rounded-md border border-border bg-background p-2">
          <div className="h-2 w-28 rounded bg-foreground/70" />
          <div className="size-2.5 rounded bg-muted-foreground/40" />
        </div>
        <div className="space-y-1 rounded-md border border-primary/30 bg-primary/5 p-2">
          <div className="flex items-center justify-between">
            <div className="h-2 w-24 rounded bg-primary" />
            <div className="size-2.5 rounded bg-primary" />
          </div>
          <div className="h-1.5 w-full rounded bg-muted-foreground/30" />
        </div>
      </div>
    </WireframeLayout>
  );
}
