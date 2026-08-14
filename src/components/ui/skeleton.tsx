import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-md skeleton-shimmer",
        className
      )}
      aria-hidden="true"
      {...props}
    />
  );
}

function CardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border/60 bg-card p-6 space-y-4",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-5 w-14 rounded-full" />
      </div>
      <Skeleton className="h-3.5 w-44" />
      <div className="space-y-2.5 pt-1">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
        <Skeleton className="h-3 w-3/5" />
      </div>
    </div>
  );
}

function KPISkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border/60 bg-card p-5 sm:p-6 space-y-3",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-8 w-8 rounded-lg" />
      </div>
      <Skeleton className="h-9 w-36" />
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-14 rounded-md" />
        <Skeleton className="h-3 w-20" />
      </div>
      <Skeleton className="h-1.5 w-full rounded-full" />
    </div>
  );
}

function TableSkeleton({
  rows = 5,
  columns = 4,
  className,
}: {
  rows?: number;
  columns?: number;
  className?: string;
}) {
  return (
    <div className={cn("rounded-xl border border-border/60 overflow-hidden bg-card", className)}>
      {/* Header */}
      <div className="bg-muted/40 px-4 py-3 border-b border-border/60 flex items-center gap-4">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} className={cn("h-3.5", i === 0 ? "w-32" : "w-16")} />
        ))}
      </div>
      {/* Rows */}
      <div className="divide-y divide-border/40">
        {Array.from({ length: rows }).map((_, rowIdx) => (
          <div key={rowIdx} className="px-4 py-3.5 flex items-center gap-4">
            {Array.from({ length: columns }).map((_, colIdx) => (
              <Skeleton
                key={colIdx}
                className={cn(
                  "h-3.5",
                  colIdx === 0 ? "w-32" : colIdx === 1 ? "w-24" : "w-16"
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ChartSkeleton({ height = 280, className }: { height?: number; className?: string }) {
  return (
    <div
      className={cn("rounded-xl border border-border/60 bg-card p-6 space-y-4", className)}
    >
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-3 w-52" />
        </div>
        <Skeleton className="h-7 w-24 rounded-lg" />
      </div>
      <div
        style={{ height }}
        className="flex items-end gap-2 pt-4 px-2"
      >
        {Array.from({ length: 8 }).map((_, i) => {
          const heights = ["42%", "68%", "54%", "88%", "62%", "82%", "48%", "94%"];
          return (
            <div
              key={i}
              className="flex-1 rounded-t-md skeleton-shimmer"
              style={{
                height: heights[i % heights.length],
                animationDelay: `${i * 0.1}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

function AiSummarySkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/[0.04] to-card p-5 sm:p-6 space-y-4",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-xl" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3 w-48" />
          </div>
        </div>
        <Skeleton className="h-7 w-16 rounded-full" />
      </div>
      {/* Headline */}
      <div className="flex items-start gap-2.5">
        <Skeleton className="h-4 w-4 shrink-0 mt-0.5 rounded-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
      {/* Bullets */}
      <div className="space-y-2">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-start gap-2.5 rounded-xl border px-3 py-2.5 bg-muted/30">
            <Skeleton className="h-3.5 w-3.5 rounded-full mt-0.5 shrink-0" />
            <Skeleton className={cn("h-3.5", i === 2 ? "w-3/5" : "w-4/5")} />
          </div>
        ))}
      </div>
      {/* CTA */}
      <div className="flex items-center justify-between pt-2 border-t border-border/40">
        <div className="space-y-1.5">
          <Skeleton className="h-3.5 w-44" />
          <Skeleton className="h-3 w-32" />
        </div>
        <Skeleton className="h-7 w-28 rounded-lg" />
      </div>
    </div>
  );
}

export {
  Skeleton,
  CardSkeleton,
  KPISkeleton,
  TableSkeleton,
  ChartSkeleton,
  AiSummarySkeleton,
};
