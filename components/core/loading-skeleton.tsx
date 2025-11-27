export function StatCardSkeleton() {
  return (
    <div className="rounded-xl p-6 bg-white/10 backdrop-blur-md border border-white/20 animate-pulse">
      <div className="h-10 w-10 bg-muted rounded-lg mb-4" />
      <div className="h-4 w-24 bg-muted rounded mb-2" />
      <div className="h-8 w-32 bg-muted rounded mb-2" />
      <div className="h-3 w-40 bg-muted rounded" />
    </div>
  )
}

export function ChartCardSkeleton() {
  return (
    <div className="rounded-xl p-6 bg-white/10 backdrop-blur-md border border-white/20 animate-pulse">
      <div className="h-6 w-40 bg-muted rounded mb-4" />
      <div className="space-y-3">
        <div className="h-40 bg-muted rounded" />
      </div>
    </div>
  )
}
