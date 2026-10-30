import type { BaseSkeletonProps } from "@/components/skeletons/types";
import { SkeletonLayout } from "@/components/skeletons/skeleton-layout";

export function ButtonCollection01Skeleton({ className }: BaseSkeletonProps) {
  return (
    <SkeletonLayout className={className} withCard={false}>
      {/* Single Tactile Primary Button */}
      <div className="bg-foreground flex items-center gap-2.5 rounded-lg px-5 py-2.5 shadow-sm">
        <div className="bg-muted size-3.5 rounded-xs" />
        <div className="bg-muted h-2.5 w-20 rounded-xs" />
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
