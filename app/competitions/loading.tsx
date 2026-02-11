import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export default function CompetitionsLoading() {
  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <div className="neo rounded-3xl p-6 md:p-8 mb-6 md:mb-8">
          <div className="h-12 bg-muted animate-pulse rounded-lg mb-4 w-3/4" />
          <div className="h-6 bg-muted animate-pulse rounded-lg w-1/2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="neo p-6">
              <div className="w-12 h-12 bg-muted animate-pulse rounded-full mx-auto mb-4" />
              <div className="h-8 bg-muted animate-pulse rounded-lg mb-2" />
              <div className="h-4 bg-muted animate-pulse rounded-lg" />
            </Card>
          ))}
        </div>

        <div className="neo rounded-2xl h-48 md:h-64 bg-muted animate-pulse mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="neo overflow-hidden">
              <div className="aspect-video bg-muted animate-pulse" />
              <div className="p-4 md:p-6 space-y-3">
                <div className="h-6 bg-muted animate-pulse rounded-lg w-3/4" />
                <div className="space-y-2">
                  <div className="h-4 bg-muted animate-pulse rounded-lg" />
                  <div className="h-4 bg-muted animate-pulse rounded-lg" />
                  <div className="h-4 bg-muted animate-pulse rounded-lg" />
                </div>
                <div className="h-10 bg-muted animate-pulse rounded-xl mt-4" />
              </div>
            </Card>
          ))}
        </div>

        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
        </div>
      </main>
    </div>
  )
}
