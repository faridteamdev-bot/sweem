import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ImageSlider } from "@/components/image-slider"
import { Search, Award, Calendar, MapPin, Medal, TrendingUp, Users } from "lucide-react"
import { toPersianNumber } from "@/lib/utils"
import Link from "next/link"
import { getSwimmers, getSwimmersStats } from "@/lib/actions/swimmers"

const sliderImages = [
  "/male-athlete-swimming.jpg",
  "/female-athlete-swimming.jpg",
  "/professional-swimmer-male.jpg",
  "/professional-swimmer-female.jpg",
]

export const dynamic = "force-dynamic"

export default async function SwimmersPage() {
  const swimmers = await getSwimmers()
  const stats = await getSwimmersStats()

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 animate__animated animate__fadeIn" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <div className="neo rounded-3xl p-6 md:p-10 mb-8 animate__animated animate__fadeInDown backdrop-blur-sm bg-background/80">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-6">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-l from-primary via-accent to-primary-light bg-clip-text text-transparent">
                شناگران حرفه‌ای ایران
              </h1>
              <p className="text-base md:text-lg text-muted-foreground">
                پروفایل کامل شناگران برتر کشور با رکوردها و دستاوردها
              </p>
            </div>
            <div className="flex gap-3">
              <Button className="neo rounded-xl px-6 py-6">
                <Users size={20} className="ml-2" />
                همه شناگران
              </Button>
            </div>
          </div>

          <div className="relative max-w-2xl">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input placeholder="جستجوی شناگر، تخصص، رکورد..." className="pr-12 py-6 rounded-xl neo-inset text-lg" />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate__animated animate__fadeIn">
          <Card className="neo p-4 md:p-6 hover:scale-105 transition-all cursor-pointer backdrop-blur-sm bg-background/80">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <div className="p-2 md:p-3 neo rounded-xl">
                <Users className="w-6 md:w-8 h-6 md:h-8 text-primary" />
              </div>
              <div className="text-center md:text-right">
                <p className="text-xs md:text-sm text-muted-foreground">تعداد شناگران</p>
                <h3 className="text-xl md:text-2xl font-bold">{toPersianNumber(stats.totalSwimmers)}</h3>
              </div>
            </div>
          </Card>
          <Card className="neo p-4 md:p-6 hover:scale-105 transition-all cursor-pointer backdrop-blur-sm bg-background/80">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <div className="p-2 md:p-3 neo rounded-xl">
                <Medal className="w-6 md:w-8 h-6 md:h-8 text-warning" />
              </div>
              <div className="text-center md:text-right">
                <p className="text-xs md:text-sm text-muted-foreground">مجموع مدال‌ها</p>
                <h3 className="text-xl md:text-2xl font-bold">{toPersianNumber(stats.totalMedals)}</h3>
              </div>
            </div>
          </Card>
          <Card className="neo p-4 md:p-6 hover:scale-105 transition-all cursor-pointer backdrop-blur-sm bg-background/80">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <div className="p-2 md:p-3 neo rounded-xl">
                <Award className="w-6 md:w-8 h-6 md:h-8 text-accent" />
              </div>
              <div className="text-center md:text-right">
                <p className="text-xs md:text-sm text-muted-foreground">رکوردهای ملی</p>
                <h3 className="text-xl md:text-2xl font-bold">{toPersianNumber(stats.nationalRecords)}</h3>
              </div>
            </div>
          </Card>
          <Card className="neo p-4 md:p-6 hover:scale-105 transition-all cursor-pointer backdrop-blur-sm bg-background/80">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <div className="p-2 md:p-3 neo rounded-xl">
                <TrendingUp className="w-6 md:w-8 h-6 md:h-8 text-success" />
              </div>
              <div className="text-center md:text-right">
                <p className="text-xs md:text-sm text-muted-foreground">مسابقات امسال</p>
                <h3 className="text-xl md:text-2xl font-bold">{toPersianNumber(stats.competitionsThisYear)}</h3>
              </div>
            </div>
          </Card>
        </div>

        <div className="mb-8 animate__animated animate__fadeInUp">
          <ImageSlider images={sliderImages} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {swimmers.map((swimmer, index) => (
            <Link key={swimmer.id} href={`/swimmers/${swimmer.id}`}>
              <Card
                className={`neo overflow-hidden hover:scale-105 hover:shadow-2xl transition-all cursor-pointer animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80 group`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={swimmer.image_url || "/placeholder.svg"}
                    alt={swimmer.full_name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    رتبه {toPersianNumber(swimmer.national_rank || index + 1)}
                  </div>
                  <div className="absolute bottom-4 right-4 left-4">
                    <div className="flex gap-2">
                      <div className="flex items-center gap-1 bg-warning/90 text-white px-3 py-1 rounded-full text-sm font-bold">
                        <Medal size={14} />
                        {toPersianNumber(swimmer.gold_medals)}
                      </div>
                      <div className="flex items-center gap-1 bg-muted/90 text-foreground px-3 py-1 rounded-full text-sm font-bold">
                        <Medal size={14} />
                        {toPersianNumber(swimmer.silver_medals)}
                      </div>
                      <div className="flex items-center gap-1 bg-orange-600/90 text-white px-3 py-1 rounded-full text-sm font-bold">
                        <Medal size={14} />
                        {toPersianNumber(swimmer.bronze_medals)}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{swimmer.full_name}</h3>
                  <p className="text-primary font-semibold text-lg mb-4">{swimmer.specialty}</p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-base text-muted-foreground">
                      <Award size={18} className="text-primary" />
                      <span>بهترین رکورد: {toPersianNumber(swimmer.best_record || "ثبت نشده")}</span>
                    </div>
                    <div className="flex items-center gap-2 text-base text-muted-foreground">
                      <Calendar size={18} className="text-accent" />
                      <span>{toPersianNumber(swimmer.competitions_count || 0)} مسابقه</span>
                    </div>
                    <div className="flex items-center gap-2 text-base text-muted-foreground">
                      <MapPin size={18} className="text-primary-light" />
                      <span>{swimmer.city || "تهران"}, ایران</span>
                    </div>
                  </div>

                  <Button className="w-full mt-6 rounded-xl neo bg-gradient-to-l from-primary to-accent text-white hover:shadow-lg transition-all">
                    مشاهده پروفایل کامل
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {swimmers.length === 0 && (
          <Card className="neo p-12 text-center">
            <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">هنوز شناگری ثبت نشده است</h3>
            <p className="text-muted-foreground">لطفا دیتابیس را seed کنید یا از پنل ادمین شناگر اضافه کنید</p>
          </Card>
        )}
      </main>
    </div>
  )
}
