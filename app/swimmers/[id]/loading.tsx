import { Sidebar } from "@/components/sidebar"
import { SkeletonList } from "@/components/skeleton-card"

export default function SwimmerDetailLoading() {
  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <div className="neo rounded-2xl p-6 mb-6 animate-pulse">
          <div className="h-10 bg-muted rounded w-32" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="neo rounded-2xl p-6 animate-pulse">
              <div className="aspect-square bg-muted rounded-2xl mb-6" />
              <div className="space-y-4">
                <div className="h-8 bg-muted rounded w-3/4 mx-auto" />
                <div className="h-6 bg-muted rounded w-1/2 mx-auto" />
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded" />
                  <div className="h-4 bg-muted rounded" />
                  <div className="h-4 bg-muted rounded" />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <SkeletonList />
          </div>
        </div>
      </main>
    </div>
  )
}
