import { Skeleton } from "@/components/ui/skeleton"
import { Card } from "@/components/ui/card"

export default function CompetitionDetailLoading() {
  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <Skeleton className="h-10 w-40 mb-6 rounded-xl" />

        <Card className="neo p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <Skeleton className="h-6 w-20 mb-4 rounded-full" />
              <Skeleton className="h-10 w-full mb-2" />
              <Skeleton className="h-10 w-3/4 mb-6" />
              <Skeleton className="h-20 w-full mb-6" />

              <div className="space-y-3 mb-6">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-6 w-56" />
                <Skeleton className="h-6 w-40" />
              </div>

              <Skeleton className="h-8 w-32 rounded-full" />
            </div>

            <Skeleton className="aspect-video rounded-2xl" />
          </div>
        </Card>

        <Card className="neo p-8">
          <Skeleton className="h-8 w-48 mb-6" />
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 w-full rounded-xl" />
            ))}
          </div>
        </Card>
      </main>
    </div>
  )
}
