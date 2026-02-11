import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"

export default function EditProfileLoading() {
  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-4xl">
        <div className="neo rounded-2xl p-6 mb-6 animate-pulse">
          <div className="h-10 bg-muted rounded w-48" />
        </div>

        <Card className="neo p-8 animate-pulse">
          <div className="space-y-6">
            <div className="w-32 h-32 bg-muted rounded-full mx-auto" />
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-16 bg-muted rounded-xl" />
              ))}
            </div>
            <div className="h-12 bg-muted rounded-xl" />
          </div>
        </Card>
      </main>
    </div>
  )
}
