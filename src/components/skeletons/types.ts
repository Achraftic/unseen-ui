import * as React from "react";

export interface BaseSkeletonProps {
  className?: string;
}

export interface SkeletonProps extends BaseSkeletonProps {
  name?: string;
  category?: string;
}
