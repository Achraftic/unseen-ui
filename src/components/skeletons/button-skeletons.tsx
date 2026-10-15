import type { BaseSkeletonProps } from "./types";
import { SkeletonLayout } from "./skeleton-layout";

export function ButtonCollection01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} withCard={false}>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 w-full max-w-2xl py-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex flex-col items-center gap-3">
            <div className="h-2 w-16 rounded bg-muted/60" />
            <div className="h-10 w-32 rounded-xl bg-muted animate-pulse" />
          </div>
        ))}
      </div>
    </SkeletonLayout>
  );
}

function BaseButtonPreviewSkeleton({
  className,
  isPill = false,
}: BaseSkeletonProps & { isPill?: boolean }) {
  const roundedClass = isPill ? "rounded-full" : "rounded-lg";

  return (
    <SkeletonLayout className={className} withCard={false}>
      <div className="flex flex-col items-center gap-10 w-full max-w-xl py-6">
        {/* 1. Default */}
        <div className="flex flex-col items-center gap-2 w-full">
          <div className="h-2 w-12 rounded bg-muted/60" />
          <div className={`h-10 w-36 ${roundedClass} bg-muted animate-pulse`} />
        </div>

        {/* 2. Sizes */}
        <div className="flex flex-col items-center gap-2 w-full">
          <div className="h-2 w-10 rounded bg-muted/60" />
          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            <div className={`h-7 w-20 ${roundedClass} bg-muted/60 animate-pulse`} />
            <div className={`h-8 w-24 ${roundedClass} bg-muted/70 animate-pulse`} />
            <div className={`h-10 w-28 ${roundedClass} bg-muted animate-pulse`} />
            <div className={`h-12 w-32 ${roundedClass} bg-muted/90 animate-pulse`} />
          </div>
        </div>

        {/* 3. With Icon */}
        <div className="flex flex-col items-center gap-2 w-full">
          <div className="h-2 w-14 rounded bg-muted/60" />
          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            <div className={`h-7 w-24 ${roundedClass} bg-muted/50`} />
            <div className={`h-8 w-28 ${roundedClass} bg-muted/60`} />
            <div className={`h-10 w-36 ${roundedClass} bg-muted/70`} />
            <div className={`h-12 w-40 ${roundedClass} bg-muted/80`} />
          </div>
        </div>
      </div>
    </SkeletonLayout>
  );
}

export function ButtonAuroraSkeleton({ className }: BaseSkeletonProps) {
  return <BaseButtonPreviewSkeleton className={className} isPill={true} />;
}

export function ButtonTactileGradientSkeleton({ className }: BaseSkeletonProps) {
  return <BaseButtonPreviewSkeleton className={className} isPill={false} />;
}

export function ButtonFrostedGlassSkeleton({ className }: BaseSkeletonProps) {
  return <BaseButtonPreviewSkeleton className={className} isPill={true} />;
}

export function ButtonAmbientRadiantSkeleton({ className }: BaseSkeletonProps) {
  return <BaseButtonPreviewSkeleton className={className} isPill={false} />;
}

export function ButtonSoftDestructiveSkeleton({ className }: BaseSkeletonProps) {
  return <BaseButtonPreviewSkeleton className={className} isPill={false} />;
}

export function ButtonTactileWrapPillSkeleton({ className }: BaseSkeletonProps) {
  return <BaseButtonPreviewSkeleton className={className} isPill={true} />;
}

export function ButtonSolarBeamSkeleton({ className }: BaseSkeletonProps) {
  return <BaseButtonPreviewSkeleton className={className} isPill={true} />;
}

export function ButtonEditorialPillSkeleton({ className }: BaseSkeletonProps) {
  return <BaseButtonPreviewSkeleton className={className} isPill={true} />;
}
