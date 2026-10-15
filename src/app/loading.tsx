import { DotmSquare3 } from "@/components/ui/custom/dotm-square-3";

export default function Loading() {
  return (
    <main
      id="main-content"
      className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-3">
      <h1 className="sr-only">Loading content</h1>
      <div role="status" aria-live="polite" className="flex flex-col items-center gap-3">
        <DotmSquare3 size={32} dotSize={4} speed={1.2} className="text-foreground" />
        <span className="sr-only">Loading page</span>
      </div>
    </main>
  );
}
