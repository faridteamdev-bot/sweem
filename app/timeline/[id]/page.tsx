import { Sidebar } from "@/components/sidebar"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Trophy, Users, ArrowRight, Clock } from "lucide-react"
import { toPersianNumber } from "@/lib/utils"
import { getTimelineEvent } from "@/lib/actions/timeline"
import { notFound } from "next/navigation"
import Link from "next/link"

export const dynamic = "force-dynamic"

export default async function TimelineEventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = await getTimelineEvent(Number.parseInt(id))

  if (!event) {
    notFound()
  }

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-5xl">
        <Link href="/timeline">
          <Button variant="outline" className="neo rounded-xl mb-6 bg-transparent">
            <ArrowRight className="ml-2" size={18} />
            بازگشت به تایم لاین
          </Button>
        </Link>

        <Card className="neo p-6 md:p-10 animate__animated animate__fadeInDown backdrop-blur-sm bg-background/80">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-l from-primary via-accent to-primary-light bg-clip-text text-transparent">
                {event.title}
              </h1>
              <Badge
                className={`text-sm ${
                  event.status === "completed" ? "bg-muted text-foreground" : "bg-success text-white"
                }`}
              >
                {event.status === "completed"
                  ? "برگزار شده"
                  : event.status === "upcoming"
                    ? "پیش رو"
                    : "در حال برگزاری"}
              </Badge>
            </div>
            <div className="p-3 neo rounded-xl">
              <Trophy className="w-10 h-10 text-primary" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="neo p-6">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="text-primary" size={24} />
                <h3 className="font-bold text-lg">تاریخ برگزاری</h3>
              </div>
              <p className="text-2xl font-bold text-primary">
                {toPersianNumber(new Date(event.event_date).toLocaleDateString("fa-IR"))}
              </p>
            </Card>

            <Card className="neo p-6">
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="text-accent" size={24} />
                <h3 className="font-bold text-lg">مکان برگزاری</h3>
              </div>
              <p className="text-xl font-semibold">{event.location || "تعیین نشده"}</p>
            </Card>

            <Card className="neo p-6">
              <div className="flex items-center gap-3 mb-2">
                <Users className="text-success" size={24} />
                <h3 className="font-bold text-lg">تعداد شرکت‌کنندگان</h3>
              </div>
              <p className="text-2xl font-bold text-success">{toPersianNumber(event.participants_count || 0)} نفر</p>
            </Card>

            <Card className="neo p-6">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="text-warning" size={24} />
                <h3 className="font-bold text-lg">نوع رویداد</h3>
              </div>
              <p className="text-xl font-semibold">
                {event.event_type === "competition"
                  ? "مسابقه"
                  : event.event_type === "training"
                    ? "اردو تمرینی"
                    : "رویداد"}
              </p>
            </Card>
          </div>

          {event.description && (
            <Card className="neo p-6 mb-6">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Trophy className="text-primary" />
                توضیحات رویداد
              </h3>
              <p className="text-lg leading-relaxed text-muted-foreground">{event.description}</p>
            </Card>
          )}

          {event.results && (
            <Card className="neo p-6">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Trophy className="text-warning" />
                نتایج و جزئیات
              </h3>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed">{event.results}</p>
              </div>
            </Card>
          )}
        </Card>

        <Footer />
      </main>
    </div>
  )
}
