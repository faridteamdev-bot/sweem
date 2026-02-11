import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, Calendar, MapPin, Users, Medal, Award } from "lucide-react"
import { toPersianNumber } from "@/lib/utils"
import Link from "next/link"
import { getCompetitions, getCompetitionsStats } from "@/lib/actions/competitions"

export const dynamic = "force-dynamic"

export default async function CompetitionsPage() {
  const competitions = await getCompetitions()
  const stats = await getCompetitionsStats()

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <div className="neo rounded-3xl p-6 md:p-8 mb-6 md:mb-8 animate__animated animate__fadeInDown">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-l from-primary via-accent to-primary-light bg-clip-text text-transparent">
            مسابقات و رویدادها
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">اطلاعات کامل مسابقات ملی و بین‌المللی شنا</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 animate__animated animate__fadeIn">
          <Card className="neo p-6 text-center hover:scale-105 transition-transform">
            <Trophy className="w-12 h-12 text-warning mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">{toPersianNumber(stats.activeCompetitions)}</h3>
            <p className="text-muted-foreground">مسابقه فعال</p>
          </Card>
          <Card className="neo p-6 text-center hover:scale-105 transition-transform">
            <Medal className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">{toPersianNumber(stats.totalParticipants)}+</h3>
            <p className="text-muted-foreground">شرکت کننده</p>
          </Card>
          <Card className="neo p-6 text-center hover:scale-105 transition-transform">
            <Award className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">{toPersianNumber(stats.totalMedals)}</h3>
            <p className="text-muted-foreground">مدال اهدا شده</p>
          </Card>
        </div>

        <div className="neo rounded-2xl overflow-hidden mb-8 h-48 md:h-64 animate__animated animate__fadeInLeft">
          <img src="/male-athlete-swimming.jpg" alt="مسابقات شنا" className="w-full h-full object-cover" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {competitions.map((competition, index) => (
            <Link key={competition.id} href={`/competitions/${competition.id}`}>
              <Card
                className={`neo overflow-hidden hover:scale-105 transition-transform cursor-pointer animate__animated animate__fadeInUp`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={competition.image_url || "/placeholder.svg"}
                    alt={competition.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold">
                    {competition.category}
                  </div>
                  <div
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-bold ${
                      competition.status === "registration_open"
                        ? "bg-success text-white"
                        : competition.status === "upcoming"
                          ? "bg-warning text-white"
                          : "bg-muted text-foreground"
                    }`}
                  >
                    {competition.status === "registration_open"
                      ? "ثبت‌نام باز"
                      : competition.status === "upcoming"
                        ? "آینده"
                        : "پایان یافته"}
                  </div>
                </div>
                <div className="p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-bold mb-3 leading-relaxed">{competition.title}</h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
                      <Calendar size={18} className="text-primary" />
                      <span>{toPersianNumber(new Date(competition.start_date).toLocaleDateString("fa-IR"))}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
                      <MapPin size={18} className="text-accent" />
                      <span>{competition.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
                      <Users size={18} className="text-success" />
                      <span>{toPersianNumber(competition.participants_count || 0)} شرکت‌کننده</span>
                    </div>
                  </div>

                  <Button className="w-full rounded-xl neo bg-transparent" variant="outline">
                    <Trophy className="ml-2" size={18} />
                    جزئیات و نتایج
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {competitions.length === 0 && (
          <Card className="neo p-12 text-center">
            <Trophy className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">هنوز مسابقه‌ای ثبت نشده است</h3>
            <p className="text-muted-foreground">لطفا دیتابیس را seed کنید یا از پنل ادمین مسابقه اضافه کنید</p>
          </Card>
        )}
      </main>
    </div>
  )
}
