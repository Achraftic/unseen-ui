import { WireframeLayout } from "./wireframe-layout";

export function CardWireframe() {
  return (
    <WireframeLayout>
      <div className="w-full space-y-2 rounded-lg border border-border bg-background p-3">
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-16 rounded bg-primary/80" />
          <div className="h-2 w-8 rounded bg-muted-foreground/40" />
        </div>
        <div className="h-2 w-full rounded bg-muted-foreground/20" />
        <div className="h-2 w-2/3 rounded bg-muted-foreground/20" />
      </div>
    </WireframeLayout>
  );
}
