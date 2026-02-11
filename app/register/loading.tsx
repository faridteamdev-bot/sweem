import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export default function RegisterLoading() {
  return (
    <div className="min-h-screen relative flex items-center justify-center">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-md">
        <Card className="neo p-6 md:p-8">
          <div className="text-center mb-6 md:mb-8">
            <div className="w-16 h-16 bg-muted animate-pulse rounded-full mx-auto mb-4" />
            <div className="h-8 bg-muted animate-pulse rounded-lg mb-2 w-3/4 mx-auto" />
            <div className="h-4 bg-muted animate-pulse rounded-lg w-1/2 mx-auto" />
          </div>

          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
          </div>
        </Card>
      </main>
    </div>
  )
}
