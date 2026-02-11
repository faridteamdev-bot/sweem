import { Sidebar } from "@/components/sidebar"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, Users, Trophy, ArrowRight } from "lucide-react"
import { toPersianNumber } from "@/lib/utils"
import Link from "next/link"
import { getCompetitionById, getCompetitionResults } from "@/lib/actions/competitions"
import { notFound } from "next/navigation"

export const dynamic = "force-dynamic"

export default async function CompetitionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const competition = await getCompetitionById(Number.parseInt(id))

  if (!competition) {
    notFound()
  }

  const results = await getCompetitionResults(competition.id)

  const groupedResults = (results || []).reduce((acc: any, result: any) => {
    const key = `${result.gender}-${result.age_category}`
    if (!acc[key]) {
      acc[key] = []
    }
    acc[key].push(result)
    return acc
  }, {})

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <div className="flex items-center justify-between mb-6 animate__animated animate__fadeInDown">
          <Link href="/competitions">
            <Button variant="outline" className="neo rounded-xl bg-transparent">
              <ArrowRight size={20} className="ml-2" />
              بازگشت به مسابقات
            </Button>
          </Link>
        </div>

        <Card className="neo p-8 mb-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <Badge className="mb-4 bg-primary text-white">{competition.category}</Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{competition.title}</h1>
              <p className="text-muted-foreground mb-6">{competition.description}</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <Calendar size={20} className="text-primary" />
                  <span>{toPersianNumber(new Date(competition.start_date).toLocaleDateString("fa-IR"))}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={20} className="text-accent" />
                  <span>{competition.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users size={20} className="text-success" />
                  <span>{toPersianNumber(competition.participants_count || 0)} شرکت‌کننده</span>
                </div>
              </div>

              <Badge
                className={`${
                  competition.status === "completed"
                    ? "bg-muted text-foreground"
                    : competition.status === "ongoing"
                      ? "bg-warning text-white"
                      : "bg-success text-white"
                } px-4 py-2`}
              >
                {competition.status === "completed"
                  ? "برگزار شده"
                  : competition.status === "ongoing"
                    ? "در حال برگزاری"
                    : "پیش رو"}
              </Badge>
            </div>

            <div className="neo rounded-2xl overflow-hidden aspect-video">
              <img
                src={competition.image_url || "/placeholder.svg"}
                alt={competition.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Card>

        {results.length > 0 && (
          <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Trophy className="text-warning" />
              نتایج مسابقات
            </h2>

            <Tabs defaultValue="male-senior" className="w-full">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6 bg-transparent">
                <TabsTrigger value="male-senior" className="neo data-[state=active]:neo-inset">
                  مردان - بزرگسالان
                </TabsTrigger>
                <TabsTrigger value="male-junior" className="neo data-[state=active]:neo-inset">
                  مردان - جوانان
                </TabsTrigger>
                <TabsTrigger value="female-senior" className="neo data-[state=active]:neo-inset">
                  زنان - بزرگسالان
                </TabsTrigger>
                <TabsTrigger value="female-junior" className="neo data-[state=active]:neo-inset">
                  زنان - جوانان
                </TabsTrigger>
              </TabsList>

              <TabsContent value="male-senior">
                <ResultsTable results={groupedResults["male-senior"] || []} />
              </TabsContent>

              <TabsContent value="male-junior">
                <ResultsTable results={groupedResults["male-junior"] || []} />
              </TabsContent>

              <TabsContent value="female-senior">
                <ResultsTable results={groupedResults["female-senior"] || []} />
              </TabsContent>

              <TabsContent value="female-junior">
                <ResultsTable results={groupedResults["female-junior"] || []} />
              </TabsContent>
            </Tabs>
          </Card>
        )}

        {results.length === 0 && (
          <Card className="neo p-12 text-center backdrop-blur-sm bg-background/80">
            <Trophy className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">نتایج هنوز منتشر نشده است</h3>
            <p className="text-muted-foreground">نتایج این مسابقه به زودی منتشر خواهد شد</p>
          </Card>
        )}

        <Footer />
      </main>
    </div>
  )
}

function ResultsTable({ results }: { results: any[] }) {
  if (results.length === 0) {
    return (
      <div className="neo p-8 rounded-xl text-center">
        <p className="text-muted-foreground">نتایجی برای این رده ثبت نشده است</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {results.map((result, index) => (
        <div
          key={index}
          className="neo p-4 rounded-xl flex items-center justify-between hover:scale-105 transition-all"
        >
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                result.rank === 1
                  ? "bg-warning text-white"
                  : result.rank === 2
                    ? "bg-muted-foreground text-white"
                    : result.rank === 3
                      ? "bg-orange-600 text-white"
                      : "bg-primary text-white"
              }`}
            >
              {toPersianNumber(result.rank)}
            </div>
            <div>
              <h3 className="font-bold text-lg">{result.swimmer_name}</h3>
              <p className="text-sm text-muted-foreground">{result.club || "باشگاه"}</p>
            </div>
          </div>
          <div className="text-left">
            <div className="text-2xl font-bold text-primary">{toPersianNumber(result.time)}</div>
            <div className="text-xs text-muted-foreground">{result.event || "رویداد"}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
