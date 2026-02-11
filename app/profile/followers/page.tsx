import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Users, UserPlus, UserMinus, ArrowRight } from "lucide-react"
import { toPersianNumber } from "@/lib/utils"
import Link from "next/link"

export const dynamic = "force-dynamic"

export default async function FollowersPage() {
  // Mock data - replace with actual data from database
  const followers = [
    { id: 1, name: "علی احمدی", username: "@ali_ahmadi", avatar: "/male-swimmer.jpg", isFollowing: true },
    { id: 2, name: "زهرا حسینی", username: "@zahra_h", avatar: "/female-swimmer.jpg", isFollowing: false },
    { id: 3, name: "محمد رضایی", username: "@m_rezaei", avatar: "/male-athlete-swimming.jpg", isFollowing: true },
  ]

  const following = [
    { id: 4, name: "رضا محمدی", username: "@reza_m", avatar: "/professional-swimmer-male.jpg", isFollowing: true },
    {
      id: 5,
      name: "مریم اکبری",
      username: "@maryam_akbari",
      avatar: "/professional-swimmer-female.jpg",
      isFollowing: true,
    },
  ]

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-5xl">
        <div className="flex items-center justify-between mb-6 animate__animated animate__fadeInDown">
          <Link href="/profile">
            <Button variant="outline" className="neo rounded-xl bg-transparent">
              <ArrowRight size={20} className="ml-2" />
              بازگشت به پروفایل
            </Button>
          </Link>
        </div>

        <Card className="neo p-6 md:p-8 mb-8 animate__animated animate__fadeInDown backdrop-blur-sm bg-background/80">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-l from-primary via-accent to-primary-light bg-clip-text text-transparent">
            دنبال‌کنندگان و دنبال‌شوندگان
          </h1>

          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input placeholder="جستجوی کاربر..." className="pr-12 py-6 rounded-xl neo-inset text-lg" />
          </div>
        </Card>

        <Tabs defaultValue="followers" className="animate__animated animate__fadeInUp">
          <TabsList className="grid grid-cols-2 gap-4 mb-6 bg-transparent">
            <TabsTrigger value="followers" className="neo data-[state=active]:neo-inset py-4 text-lg">
              <Users size={20} className="ml-2" />
              دنبال‌کنندگان ({toPersianNumber(followers.length)})
            </TabsTrigger>
            <TabsTrigger value="following" className="neo data-[state=active]:neo-inset py-4 text-lg">
              <UserPlus size={20} className="ml-2" />
              دنبال‌شوندگان ({toPersianNumber(following.length)})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="followers">
            <div className="space-y-4">
              {followers.map((user) => (
                <Card
                  key={user.id}
                  className="neo p-6 backdrop-blur-sm bg-background/80 hover:scale-105 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden neo">
                        <img
                          src={user.avatar || "/placeholder.svg"}
                          alt={user.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{user.name}</h3>
                        <p className="text-muted-foreground">{user.username}</p>
                      </div>
                    </div>
                    <Button
                      variant={user.isFollowing ? "outline" : "default"}
                      className={`neo rounded-xl ${user.isFollowing ? "bg-transparent" : "bg-gradient-to-l from-primary to-accent text-white"}`}
                    >
                      {user.isFollowing ? (
                        <>
                          <UserMinus size={18} className="ml-2" />
                          حذف دنبال‌کننده
                        </>
                      ) : (
                        <>
                          <UserPlus size={18} className="ml-2" />
                          دنبال کردن متقابل
                        </>
                      )}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="following">
            <div className="space-y-4">
              {following.map((user) => (
                <Card
                  key={user.id}
                  className="neo p-6 backdrop-blur-sm bg-background/80 hover:scale-105 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden neo">
                        <img
                          src={user.avatar || "/placeholder.svg"}
                          alt={user.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{user.name}</h3>
                        <p className="text-muted-foreground">{user.username}</p>
                      </div>
                    </div>
                    <Button variant="outline" className="neo rounded-xl bg-transparent">
                      <UserMinus size={18} className="ml-2" />
                      لغو دنبال کردن
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
