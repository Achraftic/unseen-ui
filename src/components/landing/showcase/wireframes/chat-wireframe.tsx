import { WireframeLayout } from "./wireframe-layout";

export function ChatWireframe() {
  return (
    <WireframeLayout>
      <div className="space-y-2">
        <div className="flex items-start gap-1.5">
          <div className="size-3.5 shrink-0 rounded-full bg-primary" />
          <div className="w-3/4 space-y-1 rounded-lg bg-muted p-1.5">
            <div className="h-1.5 w-full rounded bg-foreground/60" />
          </div>
        </div>
        <div className="flex items-start justify-end gap-1.5">
          <div className="w-2/3 rounded-lg bg-primary p-1.5 text-primary-foreground">
            <div className="h-1.5 w-full rounded bg-primary-foreground/80" />
          </div>
        </div>
      </div>
    </WireframeLayout>
  );
}
