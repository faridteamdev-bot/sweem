import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"

export default function ProductDetailLoading() {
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="aspect-square bg-muted neo rounded-2xl animate-pulse" />

          <Card className="neo p-8 animate-pulse">
            <div className="space-y-4">
              <div className="h-8 bg-muted rounded w-3/4" />
              <div className="h-6 bg-muted rounded w-1/2" />
              <div className="h-4 bg-muted rounded w-2/3" />
              <div className="space-y-2 pt-6">
                <div className="h-4 bg-muted rounded" />
                <div className="h-4 bg-muted rounded" />
                <div className="h-4 bg-muted rounded w-5/6" />
              </div>
              <div className="h-16 bg-muted rounded-xl mt-6" />
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
