import { WireframeLayout } from "./wireframe-layout";

export function HeaderWireframe() {
  return (
    <WireframeLayout>
      <div className="space-y-2 rounded-lg border border-border bg-background p-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-4 rounded bg-primary" />
            <div className="h-2 w-10 rounded bg-foreground/70" />
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-6 rounded bg-muted-foreground/30" />
            <div className="h-2 w-6 rounded bg-muted-foreground/30" />
            <div className="flex h-5 w-10 items-center justify-center rounded bg-primary font-medium text-[9px] text-primary-foreground">
              CTA
            </div>
          </div>
        </div>
      </div>
    </WireframeLayout>
  );
}
