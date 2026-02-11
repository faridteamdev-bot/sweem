import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ImageSlider } from "@/components/image-slider"
import {
  Award,
  Calendar,
  Medal,
  TrendingUp,
  Trophy,
  Activity,
  Target,
  ArrowRight,
  Share2,
  Heart,
  Users,
} from "lucide-react"
import { toPersianNumber } from "@/lib/utils"
import Link from "next/link"
import { getSwimmerById } from "@/lib/actions/swimmers"
import { notFound } from "next/navigation"

export const dynamic = "force-dynamic"

export default async function SwimmerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const swimmer = await getSwimmerById(Number.parseInt(id))

  if (!swimmer) {
    notFound()
  }

  const images =
    swimmer.photos?.length > 0
      ? swimmer.photos.map((p: any) => p.image_url)
      : [swimmer.image_url || "/male-swimmer.jpg"]

  const relatedSwimmers = [
    { id: 2, name: "زهرا حسینی", specialty: "شنای کرال", image: "/female-swimmer.jpg" },
    { id: 3, name: "محمد رضایی", specialty: "شنای قورباغه", image: "/male-athlete-swimming.jpg" },
    { id: 4, name: "فاطمه کریمی", specialty: "شنای پشت", image: "/female-athlete-swimming.jpg" },
  ]

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <div className="flex items-center justify-between mb-6 animate__animated animate__fadeInDown">
          <Link href="/swimmers">
            <Button variant="outline" className="neo rounded-xl bg-transparent">
              <ArrowRight size={20} className="ml-2" />
              بازگشت به لیست
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="neo rounded-xl bg-transparent">
              <Share2 size={20} />
            </Button>
            <Button variant="outline" size="icon" className="neo rounded-xl bg-transparent">
              <Heart size={20} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1">
            <Card className="neo p-6 animate__animated animate__fadeInRight backdrop-blur-sm bg-background/80 sticky top-24">
              <div className="mb-6">
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden neo-inset">
                  <img
                    src={swimmer.image_url || "/male-swimmer.jpg"}
                    alt={swimmer.full_name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
                  <Trophy size={16} />
                  رتبه {toPersianNumber(swimmer.national_rank || 1)} کشور
                </div>
                <h1 className="text-3xl font-bold mb-2">{swimmer.full_name}</h1>
                <p className="text-xl text-primary font-semibold">{swimmer.specialty}</p>
              </div>

              {swimmer.records && swimmer.records.length > 0 && (
                <div className="mb-6 neo-inset p-4 rounded-xl">
                  <h3 className="font-bold mb-3 flex items-center gap-2">
                    <Trophy className="text-warning" size={20} />
                    بهترین رکوردها
                  </h3>
                  {swimmer.records.slice(0, 2).map((record: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <span className="text-sm text-muted-foreground">{record.event_name}</span>
                      <span className="font-bold text-primary">{toPersianNumber(record.time)}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">سن:</span>
                  <span className="font-semibold">{toPersianNumber(swimmer.age || 25)} سال</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">قد:</span>
                  <span className="font-semibold">{toPersianNumber(swimmer.height || "185")} سانتی‌متر</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">وزن:</span>
                  <span className="font-semibold">{toPersianNumber(swimmer.weight || "78")} کیلوگرم</span>
                </div>
                {swimmer.coach && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">مربی: {swimmer.coach}</span>
                  </div>
                )}
                {swimmer.club && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">باشگاه: {swimmer.club}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mb-6">
                <div className="flex-1 neo p-3 rounded-xl text-center">
                  <Medal className="w-6 h-6 text-warning mx-auto mb-1" />
                  <div className="text-2xl font-bold">{toPersianNumber(swimmer.gold_medals || 0)}</div>
                  <div className="text-xs text-muted-foreground">طلا</div>
                </div>
                <div className="flex-1 neo p-3 rounded-xl text-center">
                  <Medal className="w-6 h-6 text-muted-foreground mx-auto mb-1" />
                  <div className="text-2xl font-bold">{toPersianNumber(swimmer.silver_medals || 0)}</div>
                  <div className="text-xs text-muted-foreground">نقره</div>
                </div>
                <div className="flex-1 neo p-3 rounded-xl text-center">
                  <Medal className="w-6 h-6 text-orange-600 mx-auto mb-1" />
                  <div className="text-2xl font-bold">{toPersianNumber(swimmer.bronze_medals || 0)}</div>
                  <div className="text-xs text-muted-foreground">برنز</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="neo p-3 rounded-xl text-center hover:scale-105 transition-all cursor-pointer">
                  <div className="text-xl font-bold">{toPersianNumber(swimmer.followers_count || 0)}</div>
                  <div className="text-xs text-muted-foreground">دنبال‌کننده</div>
                </div>
                <div className="neo p-3 rounded-xl text-center hover:scale-105 transition-all cursor-pointer">
                  <div className="text-xl font-bold">{toPersianNumber(swimmer.following_count || 0)}</div>
                  <div className="text-xs text-muted-foreground">دنبال‌شونده</div>
                </div>
              </div>

              <Button className="w-full rounded-xl neo bg-gradient-to-l from-primary to-accent text-white py-6 text-lg mb-4">
                دنبال کردن
              </Button>

              {swimmer.sponsors && swimmer.sponsors.length > 0 && (
                <div className="neo-inset p-4 rounded-xl">
                  <h3 className="font-bold mb-3 text-sm text-muted-foreground">اسپانسرها</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {swimmer.sponsors.map((sponsor: any, index: number) => (
                      <div key={index} className="neo p-2 rounded-lg flex items-center justify-center">
                        <img
                          src={sponsor.logo_url || "/placeholder.svg"}
                          alt={sponsor.name}
                          className="h-8 w-auto object-contain grayscale hover:grayscale-0 transition-all"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="animate__animated animate__fadeInUp">
              <ImageSlider images={images} autoPlay interval={4000} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate__animated animate__fadeInLeft">
              <Card className="neo p-6 hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
                <Activity className="w-10 h-10 text-primary mb-3" />
                <div className="text-3xl font-bold mb-1">{toPersianNumber(swimmer.competitions_count || 0)}</div>
                <div className="text-sm text-muted-foreground">مسابقات</div>
              </Card>
              <Card className="neo p-6 hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
                <Award className="w-10 h-10 text-accent mb-3" />
                <div className="text-3xl font-bold mb-1">{toPersianNumber(swimmer.best_record || "0:00")}</div>
                <div className="text-sm text-muted-foreground">بهترین رکورد</div>
              </Card>
              <Card className="neo p-6 hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
                <Target className="w-10 h-10 text-success mb-3" />
                <div className="text-3xl font-bold mb-1">{toPersianNumber("95")}%</div>
                <div className="text-sm text-muted-foreground">نرخ برد</div>
              </Card>
            </div>

            {swimmer.bio && (
              <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="text-primary" />
                  درباره شناگر
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">{swimmer.bio}</p>
              </Card>
            )}

            {swimmer.records && swimmer.records.length > 0 && (
              <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Medal className="text-accent" />
                  رکوردهای شخصی
                </h2>
                <div className="space-y-3">
                  {swimmer.records.map((record: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 neo-inset rounded-xl hover:scale-105 transition-all"
                    >
                      <div>
                        <h3 className="font-bold mb-1">{record.event_name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar size={14} />
                          <span>{toPersianNumber(new Date(record.date).toLocaleDateString("fa-IR"))}</span>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-primary">{toPersianNumber(record.time)}</div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Users className="text-primary" />
                شناگران مرتبط
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedSwimmers.map((relSwimmer) => (
                  <Link key={relSwimmer.id} href={`/swimmers/${relSwimmer.id}`}>
                    <Card className="neo overflow-hidden hover:scale-105 transition-all cursor-pointer">
                      <div className="aspect-square relative">
                        <img
                          src={relSwimmer.image || "/placeholder.svg"}
                          alt={relSwimmer.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold mb-1">{relSwimmer.name}</h3>
                        <p className="text-sm text-primary">{relSwimmer.specialty}</p>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
