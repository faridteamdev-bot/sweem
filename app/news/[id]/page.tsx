import { Sidebar } from "@/components/sidebar"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Tag, ArrowRight, Share2, Heart, Eye } from "lucide-react"
import { toPersianNumber } from "@/lib/utils"
import Link from "next/link"
import { getNewsById, getRelatedNews } from "@/lib/actions/news"
import { notFound } from "next/navigation"

export const dynamic = "force-dynamic"

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const news = await getNewsById(Number.parseInt(id))

  if (!news) {
    notFound()
  }

  const relatedNews = await getRelatedNews(news.id, news.category)

  let tags: string[] = []
  try {
    if (news.tags) {
      tags = typeof news.tags === "string" ? JSON.parse(news.tags) : Array.isArray(news.tags) ? news.tags : []
    }
  } catch (e) {
    tags = []
  }

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-5xl">
        <div className="flex items-center justify-between mb-6 animate__animated animate__fadeInDown">
          <Link href="/news">
            <Button variant="outline" className="neo rounded-xl bg-transparent">
              <ArrowRight size={20} className="ml-2" />
              بازگشت به اخبار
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

        <Card className="neo p-8 md:p-12 mb-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
          <Badge className="mb-4 bg-primary text-white">{news.category}</Badge>

          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-relaxed">{news.title}</h1>

          <div className="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar size={16} className="text-primary" />
              <span>{toPersianNumber(new Date(news.published_date).toLocaleDateString("fa-IR"))}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <User size={16} className="text-accent" />
              <span>{news.author || "سوییم"}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Eye size={16} className="text-success" />
              <span>{toPersianNumber(news.views)} بازدید</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Heart size={16} className="text-error" />
              <span>{toPersianNumber(news.likes || 0)} پسند</span>
            </div>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden mb-8 neo">
            <img src={news.image_url || "/placeholder.svg"} alt={news.title} className="w-full h-full object-cover" />
          </div>

          <div className="prose prose-lg max-w-none mb-8">
            {(news.content || "").split("\n").map(
              (paragraph: string, index: number) =>
                paragraph.trim() && (
                  <p key={index} className="text-lg leading-relaxed mb-4 text-muted-foreground">
                    {paragraph.trim()}
                  </p>
                ),
            )}
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-6 border-t border-border">
              <Tag size={16} className="text-muted-foreground" />
              {tags.map((tag: string, index: number) => (
                <Badge key={index} variant="secondary" className="neo">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </Card>

        {relatedNews.length > 0 && (
          <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
            <h2 className="text-2xl font-bold mb-6">اخبار مرتبط</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedNews.map((item) => (
                <Link key={item.id} href={`/news/${item.id}`}>
                  <div className="neo rounded-xl overflow-hidden hover:scale-105 transition-all cursor-pointer">
                    <div className="aspect-video relative">
                      <img
                        src={item.image_url || "/placeholder.svg"}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2 line-clamp-2">{item.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar size={12} />
                        <span>{toPersianNumber(new Date(item.published_date).toLocaleDateString("fa-IR"))}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        )}

        <Footer />
      </main>
    </div>
  )
}
