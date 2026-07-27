import { WireframeLayout } from "./wireframe-layout";

export function ButtonWireframe() {
  return (
    <WireframeLayout>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="flex h-7 items-center rounded-md bg-primary px-3 font-medium text-[10px] text-primary-foreground shadow-xs">
          Primary
        </div>
        <div className="flex h-7 items-center rounded-md border border-border bg-secondary px-3 font-medium text-[10px] text-secondary-foreground">
          Secondary
        </div>
        <div className="flex h-7 items-center rounded-md border border-primary/50 bg-primary/5 px-3 font-medium text-[10px] text-primary">
          Outline
        </div>
        <div className="flex h-7 items-center rounded-md bg-muted px-3 font-medium text-[10px] text-muted-foreground">
          Ghost
        </div>
      </div>
    </WireframeLayout>
  );
}
