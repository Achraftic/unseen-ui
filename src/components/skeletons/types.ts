export interface BaseSkeletonProps {
  readonly className?: string;
}

export interface SkeletonProps extends BaseSkeletonProps {
  readonly name?: string;
  readonly category?: string;
}

