import * as React from 'react';
import { cn } from '../../utils/cn';

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-md bg-slate-800/70',
        className
      )}
      {...props}
    />
  );
}

