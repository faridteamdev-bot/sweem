import { Sidebar } from "@/components/sidebar"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Trophy, Users, Medal } from "lucide-react"
import { toPersianNumber } from "@/lib/utils"
import Link from "next/link"
import { getTimelineEvents, getTimelineStats } from "@/lib/actions/timeline"

export const dynamic = "force-dynamic"

export default async function TimelinePage() {
  const events = await getTimelineEvents()
  const stats = await getTimelineStats()

  const groupedByMonth = (events || []).reduce((acc: any, event: any) => {
    const date = new Date(event.event_date)
    const monthNames = [
      "فروردین",
      "اردیبهشت",
      "خرداد",
      "تیر",
      "مرداد",
      "شهریور",
      "مهر",
      "آبان",
      "آذر",
      "دی",
      "بهمن",
      "اسفند",
    ]
    const month = monthNames[date.getMonth()]

    if (!acc[month]) {
      acc[month] = []
    }
    acc[month].push(event)
    return acc
  }, {})

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <div className="neo rounded-3xl p-6 md:p-10 mb-8 animate__animated animate__fadeInDown backdrop-blur-sm bg-background/80">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-l from-primary via-accent to-primary-light bg-clip-text text-transparent">
            تایم لاین سالانه
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            برنامه زمانی مسابقات و رویدادهای سال {toPersianNumber("1403")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate__animated animate__fadeIn">
          <Card className="neo p-6 text-center hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
            <Trophy className="w-10 h-10 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{toPersianNumber(stats.totalEvents)}</div>
            <div className="text-sm text-muted-foreground">رویداد امسال</div>
          </Card>
          <Card className="neo p-6 text-center hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
            <Medal className="w-10 h-10 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold">{toPersianNumber(stats.completedEvents)}</div>
            <div className="text-sm text-muted-foreground">مسابقه برگزار شده</div>
          </Card>
          <Card className="neo p-6 text-center hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
            <Users className="w-10 h-10 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold">{toPersianNumber(stats.upcomingEvents)}</div>
            <div className="text-sm text-muted-foreground">رویداد پیش رو</div>
          </Card>
        </div>

        <div className="space-y-8">
          {Object.entries(groupedByMonth).map(([month, monthEvents]: [string, any], index) => (
            <div
              key={index}
              className="animate__animated animate__fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="neo px-6 py-3 rounded-xl">
                  <h2 className="text-2xl font-bold text-primary">{month}</h2>
                </div>
                <div className="flex-1 h-px bg-border" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {monthEvents.map((event: any) => (
                  <Link key={event.id} href={`/timeline/${event.id}`}>
                    <Card className="neo p-6 hover:scale-105 transition-all backdrop-blur-sm bg-background/80 cursor-pointer">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className="p-2 neo rounded-lg">
                            <Trophy className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">{event.title}</h3>
                            <Badge
                              className={`mt-1 text-xs ${
                                event.status === "completed" ? "bg-muted text-foreground" : "bg-success text-white"
                              }`}
                            >
                              {event.status === "completed" ? "برگزار شده" : "پیش رو"}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar size={16} className="text-primary" />
                          <span>{toPersianNumber(new Date(event.event_date).toLocaleDateString("fa-IR"))}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin size={16} className="text-accent" />
                          <span>{event.location}</span>
                        </div>
                      </div>

                      <Button className="w-full mt-4 rounded-xl neo bg-transparent" variant="outline">
                        مشاهده جزئیات
                      </Button>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {events.length === 0 && (
          <Card className="neo p-12 text-center">
            <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">هنوز رویدادی ثبت نشده است</h3>
            <p className="text-muted-foreground">لطفا دیتابیس را seed کنید یا از پنل ادمین رویداد اضافه کنید</p>
          </Card>
        )}

        <Footer />
      </main>
    </div>
  )
}
