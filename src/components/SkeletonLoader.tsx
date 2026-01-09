import React from 'react';

interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

export function Skeleton({ className = '', style }: SkeletonProps) {
  return <div className={`skeleton ${className}`} style={style} />;
  return <div className={`skeleton ${className}`} />;
}

export function StatCardSkeleton() {
  return (
    <div className="glass-card-premium emerald-edge p-4 space-y-3">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-8 w-32" />
      <Skeleton className="h-3 w-20" />
    </div>
  );
}

export function TransactionSkeleton() {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <Skeleton className="w-10 h-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-20" />
      </div>
      <Skeleton className="h-5 w-16" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="glass-card p-4 space-y-4">
      <Skeleton className="h-5 w-32" />
      <div className="flex items-end justify-around h-32">
        {[0.6, 0.8, 0.4, 1, 0.7, 0.5, 0.9].map((h, i) => (
          <Skeleton key={i} className="w-8" style={{ height: `${h * 100}%` }} />
        ))}
      </div>
    </div>
  );
}
