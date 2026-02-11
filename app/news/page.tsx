import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Eye, ArrowLeft, TrendingUp, MessageCircle } from "lucide-react"
import { toPersianNumber } from "@/lib/utils"
import Link from "next/link"
import { getAllNews, getNewsStats } from "@/lib/actions/news"

export const dynamic = "force-dynamic"

export default async function NewsPage() {
  const newsItems = await getAllNews()
  const stats = await getNewsStats()

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <div className="neo rounded-3xl p-6 md:p-8 mb-6 md:mb-8 animate__animated animate__fadeInDown">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-l from-primary via-accent to-primary-light bg-clip-text text-transparent">
            آخرین اخبار و رویدادها
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            جدیدترین اخبار دنیای شنا، مسابقات و رویدادهای ورزشی
          </p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-3 gap-4 md:gap-6 mb-8 animate__animated animate__fadeIn">
          <Card className="neo p-4 md:p-6 text-center hover:scale-105 transition-transform">
            <TrendingUp className="w-8 md:w-12 h-8 md:h-12 text-primary mx-auto mb-2 md:mb-4" />
            <h3 className="text-xl md:text-2xl font-bold mb-1 md:mb-2">{toPersianNumber(stats.totalNews)}</h3>
            <p className="text-xs md:text-base text-muted-foreground">اخبار منتشر شده</p>
          </Card>
          <Card className="neo p-4 md:p-6 text-center hover:scale-105 transition-transform">
            <Eye className="w-8 md:w-12 h-8 md:h-12 text-accent mx-auto mb-2 md:mb-4" />
            <h3 className="text-xl md:text-2xl font-bold mb-1 md:mb-2">{toPersianNumber(stats.totalViews)}+</h3>
            <p className="text-xs md:text-base text-muted-foreground">بازدید کننده</p>
          </Card>
          <Card className="neo p-4 md:p-6 text-center hover:scale-105 transition-transform">
            <MessageCircle className="w-8 md:w-12 h-8 md:h-12 text-success mx-auto mb-2 md:mb-4" />
            <h3 className="text-xl md:text-2xl font-bold mb-1 md:mb-2">{toPersianNumber(stats.totalComments)}</h3>
            <p className="text-xs md:text-base text-muted-foreground">نظرات کاربران</p>
          </Card>
        </div>

        <div className="neo rounded-2xl overflow-hidden mb-8 h-48 md:h-64 animate__animated animate__fadeInRight">
          <img src="/professional-swimmer-male.jpg" alt="اخبار شنا" className="w-full h-full object-cover" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {newsItems.map((news, index) => (
            <Link key={news.id} href={`/news/${news.id}`}>
              <Card
                className={`neo overflow-hidden hover:scale-105 transition-transform cursor-pointer animate__animated animate__fadeInUp`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={news.image_url || "/placeholder.svg"}
                    alt={news.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold">
                    {news.category}
                  </div>
                </div>
                <div className="p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-bold mb-3 leading-relaxed">{news.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground mb-4 leading-relaxed line-clamp-2">
                    {news.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-primary" />
                      <span>{toPersianNumber(new Date(news.published_date).toLocaleDateString("fa-IR"))}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye size={16} className="text-accent" />
                      <span>{toPersianNumber(news.views)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle size={16} className="text-success" />
                      <span>{toPersianNumber(news.comments_count || 0)}</span>
                    </div>
                  </div>

                  <Button className="w-full rounded-xl neo bg-transparent" variant="outline">
                    ادامه مطلب
                    <ArrowLeft className="mr-2" size={18} />
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {newsItems.length === 0 && (
          <Card className="neo p-12 text-center">
            <TrendingUp className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">هنوز خبری ثبت نشده است</h3>
            <p className="text-muted-foreground">لطفا دیتابیس را seed کنید یا از پنل ادمین خبر اضافه کنید</p>
          </Card>
        )}
      </main>
    </div>
  )
}
