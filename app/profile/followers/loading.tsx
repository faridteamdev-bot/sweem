import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { SkeletonCard } from "@/components/skeleton-card"

export default function FollowersLoading() {
  return (
    <div className="min-h-screen relative">
      <Sidebar />
      <main className="container mx-auto px-4 py-8 md:py-20 max-w-5xl">
        <div className="neo rounded-xl p-4 w-32 h-12 mb-6 animate-pulse" />
        <Card className="neo p-8 mb-8">
          <div className="h-12 bg-muted rounded-xl mb-4 animate-pulse" />
          <div className="h-12 bg-muted rounded-xl animate-pulse" />
        </Card>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </main>
    </div>
  )
}
