import type { BaseSkeletonProps } from "@/components/skeletons/types";
import { SkeletonLayout } from "@/components/skeletons/skeleton-layout";

export function ButtonCollection01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} withCard={false}>
      {/* Single Tactile Primary Button */}
      <div className="flex items-center gap-2.5 rounded-lg bg-foreground px-5 py-2.5 shadow-sm">
        <div className="size-3.5 rounded-xs bg-muted" />
        <div className="h-2.5 w-20 rounded-xs bg-muted" />
      </div>
    </SkeletonLayout>
  );
}

export const ButtonAuroraSkeleton = ButtonCollection01Skeleton;
export const ButtonTactileGradientSkeleton = ButtonCollection01Skeleton;
export const ButtonFrostedGlassSkeleton = ButtonCollection01Skeleton;
export const ButtonAmbientRadiantSkeleton = ButtonCollection01Skeleton;
export const ButtonSoftDestructiveSkeleton = ButtonCollection01Skeleton;
export const ButtonTactileWrapPillSkeleton = ButtonCollection01Skeleton;
export const ButtonSolarBeamSkeleton = ButtonCollection01Skeleton;
export const ButtonEditorialPillSkeleton = ButtonCollection01Skeleton;
export const ButtonSocialAuthSkeleton = ButtonCollection01Skeleton;
export const ButtonBlurredTrianglesSkeleton = ButtonCollection01Skeleton;
