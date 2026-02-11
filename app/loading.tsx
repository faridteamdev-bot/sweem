import { Loader2 } from "lucide-react"

export default function RootLoading() {
  return (
    <div className="min-h-screen relative flex items-center justify-center">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-16 h-16 text-primary animate-spin" />
        <div className="text-2xl font-bold bg-gradient-to-l from-primary via-accent to-primary-light bg-clip-text text-transparent">
          در حال بارگذاری...
        </div>
      </div>
    </div>
  )
}
