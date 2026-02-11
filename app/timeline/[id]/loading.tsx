import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { SkeletonCard } from "@/components/skeleton-card"

export default function TimelineDetailLoading() {
  return (
    <div className="min-h-screen relative">
      <Sidebar />
      <main className="container mx-auto px-4 py-8 md:py-20 max-w-5xl">
        <div className="neo rounded-xl p-4 w-32 h-12 mb-6 animate-pulse" />
        <Card className="neo p-6 md:p-10">
          <div className="h-12 bg-muted rounded-xl mb-4 animate-pulse" />
          <div className="h-6 bg-muted rounded-xl w-32 mb-8 animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </Card>
      </main>
    </div>
  )
}
