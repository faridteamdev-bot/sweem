export function SkeletonCard() {
  return (
    <div className="neo rounded-2xl overflow-hidden animate-pulse">
      <div className="aspect-square bg-muted" />
      <div className="p-6 space-y-4">
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-4 bg-muted rounded w-1/2" />
        <div className="space-y-2">
          <div className="h-3 bg-muted rounded" />
          <div className="h-3 bg-muted rounded" />
        </div>
        <div className="h-10 bg-muted rounded-xl" />
      </div>
    </div>
  )
}

export function SkeletonList() {
  return (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="neo rounded-2xl p-6 animate-pulse flex gap-4">
          <div className="w-24 h-24 bg-muted rounded-xl flex-shrink-0" />
          <div className="flex-1 space-y-3">
            <div className="h-4 bg-muted rounded w-3/4" />
            <div className="h-3 bg-muted rounded w-1/2" />
            <div className="h-3 bg-muted rounded w-2/3" />
          </div>
        </div>
      ))}
    </div>
  )
}
