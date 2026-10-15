import { DotmSquare3 } from "@/components/ui/custom/dotm-square-3";

export default function SiteLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-3">
      <DotmSquare3 size={32} dotSize={4} speed={1.2} className="text-foreground" />
      <span className="sr-only">Loading content</span>
    </div>
  );
}
