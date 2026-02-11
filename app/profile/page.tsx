import { Sidebar } from "@/components/sidebar"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ImageSlider } from "@/components/image-slider"
import {
  Mail,
  Phone,
  MapPin,
  Award,
  Trophy,
  TrendingUp,
  Settings,
  Bell,
  Shield,
  CreditCard,
  Users,
  UserPlus,
  Calendar,
} from "lucide-react"
import { toPersianNumber } from "@/lib/utils"
import Link from "next/link"

export default function ProfilePage() {
  const user = {
    name: "علی احمدی",
    email: "ali.ahmadi@example.com",
    phone: "09123456789",
    location: "تهران، ایران",
    age: 25,
    avatar: "/male-swimmer.jpg",
    membershipType: "طلایی",
    bestRecords: [
      { event: "50 متر پروانه", time: "25.2 ثانیه" },
      { event: "100 متر پروانه", time: "52.3 ثانیه" },
      { event: "200 متر پروانه", time: "1:58.7 دقیقه" },
    ],
    height: "185 سانتی‌متر",
    weight: "78 کیلوگرم",
    followers: 1250,
    following: 320,
    images: ["/male-swimmer.jpg", "/male-athlete-swimming.jpg", "/professional-swimmer-male.jpg"],
    stats: {
      competitions: 12,
      trainingSessions: 156,
      medals: 8,
      points: 2450,
    },
    sponsors: [
      { name: "برند اسپید", logo: "https://placeholder.svg?height=80&width=80&text=Speed" },
      { name: "آکوا پرو", logo: "https://placeholder.svg?height=80&width=80&text=Aqua" },
      { name: "نایک", logo: "https://placeholder.svg?height=80&width=80&text=Nike" },
    ],
    recentActivity: [
      { title: "شرکت در مسابقات قهرمانی", date: "1403/09/20", type: "competition" },
      { title: "خرید عینک شنا AQUA Pro", date: "1403/09/15", type: "purchase" },
      { title: "تمرین صبحگاهی - 2 کیلومتر", date: "1403/09/10", type: "training" },
    ],
    achievements: [
      { title: "قهرمان مسابقات استانی", icon: Trophy },
      { title: "100 جلسه تمرین", icon: TrendingUp },
      { title: "عضو فعال", icon: Award },
    ],
  }

  const relatedProfiles = [
    { id: 1, name: "محمد رضایی", specialty: "شنای آزاد", image: "/male-swimmer.jpg" },
    { id: 2, name: "سارا احمدی", specialty: "شنای کرال", image: "/female-swimmer.jpg" },
    { id: 3, name: "حسین کریمی", specialty: "شنای پروانه", image: "/professional-swimmer-male.jpg" },
  ]

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <div className="flex items-center justify-between mb-6 animate__animated animate__fadeInDown">
          <h1 className="text-3xl md:text-4xl font-bold">پروفایل کاربری</h1>
          <Link href="/profile/edit">
            <Button className="neo rounded-xl">
              <Settings size={20} className="ml-2" />
              ویرایش پروفایل
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Profile card */}
          <div className="lg:col-span-1">
            <Card className="neo p-6 text-center animate__animated animate__fadeInRight backdrop-blur-sm bg-background/80 sticky top-24">
              <div className="relative inline-block mb-4">
                <img
                  src={user.avatar || "/placeholder.svg"}
                  alt={user.name}
                  className="w-32 h-32 rounded-full object-cover neo mx-auto"
                />
                <div className="absolute bottom-0 right-0 bg-success p-2 rounded-full neo">
                  <Shield size={20} className="text-white" />
                </div>
              </div>

              <Badge className="mb-4 bg-warning text-white px-4 py-2 text-sm">{user.membershipType}</Badge>

              <h2 className="text-2xl font-bold mb-2">{user.name}</h2>

              <div className="flex items-center justify-center gap-6 mb-6 pb-6 border-b border-border">
                <Link href="/profile/followers" className="text-center hover:scale-105 transition-all">
                  <div className="text-2xl font-bold text-primary">{toPersianNumber(user.followers)}</div>
                  <div className="text-xs text-muted-foreground">دنبال‌کننده</div>
                </Link>
                <Link href="/profile/following" className="text-center hover:scale-105 transition-all">
                  <div className="text-2xl font-bold text-accent">{toPersianNumber(user.following)}</div>
                  <div className="text-xs text-muted-foreground">دنبال‌شونده</div>
                </Link>
              </div>

              <div className="space-y-3 mb-6 text-right">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail size={16} className="text-primary" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone size={16} className="text-accent" />
                  <span>{toPersianNumber(user.phone)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={16} className="text-success" />
                  <span>{user.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar size={16} className="text-warning" />
                  <span>سن: {toPersianNumber(user.age)} سال</span>
                </div>
              </div>

              <div className="space-y-2">
                <Button className="w-full neo rounded-xl bg-transparent" variant="outline">
                  <Bell size={18} className="ml-2" />
                  اعلان‌ها
                </Button>
                <Button className="w-full neo rounded-xl bg-transparent" variant="outline">
                  <CreditCard size={18} className="ml-2" />
                  اشتراک من
                </Button>
              </div>
            </Card>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-4 animate__animated animate__fadeInLeft">
              <Card className="neo p-3 md:p-6 text-center hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
                <Trophy className="w-6 md:w-10 h-6 md:h-10 text-primary mx-auto mb-1 md:mb-2" />
                <div className="text-lg md:text-2xl font-bold">{toPersianNumber(user.stats.competitions)}</div>
                <div className="text-xs md:text-sm text-muted-foreground">مسابقات</div>
              </Card>
              <Card className="neo p-3 md:p-6 text-center hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
                <TrendingUp className="w-6 md:w-10 h-6 md:h-10 text-accent mx-auto mb-1 md:mb-2" />
                <div className="text-lg md:text-2xl font-bold">{toPersianNumber(user.stats.trainingSessions)}</div>
                <div className="text-xs md:text-sm text-muted-foreground">تمرین</div>
              </Card>
              <Card className="neo p-3 md:p-6 text-center hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
                <Award className="w-6 md:w-10 h-6 md:h-10 text-warning mx-auto mb-1 md:mb-2" />
                <div className="text-lg md:text-2xl font-bold">{toPersianNumber(user.stats.medals)}</div>
                <div className="text-xs md:text-sm text-muted-foreground">مدال</div>
              </Card>
              <Card className="neo p-3 md:p-6 text-center hover:scale-105 transition-all backdrop-blur-sm bg-background/80 col-span-3 md:col-span-1">
                <Star className="w-6 md:w-10 h-6 md:h-10 text-success mx-auto mb-1 md:mb-2" />
                <div className="text-lg md:text-2xl font-bold">{toPersianNumber(user.stats.points)}</div>
                <div className="text-xs md:text-sm text-muted-foreground">امتیاز</div>
              </Card>
            </div>

            <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Trophy className="text-warning" />
                بهترین رکوردها
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {user.bestRecords.map((record, index) => (
                  <div key={index} className="neo p-4 rounded-xl text-center hover:scale-105 transition-all">
                    <p className="font-semibold text-sm mb-2">{record.event}</p>
                    <p className="text-2xl font-bold text-primary">{toPersianNumber(record.time)}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="neo p-4 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
              <ImageSlider images={user.images} autoPlay interval={3000} />
            </Card>

            {/* Physical stats */}
            <div className="grid grid-cols-2 gap-4 animate__animated animate__fadeInUp">
              <Card className="neo p-6 backdrop-blur-sm bg-background/80">
                <p className="text-sm text-muted-foreground mb-2">قد</p>
                <p className="text-2xl font-bold">{toPersianNumber(user.height)}</p>
              </Card>
              <Card className="neo p-6 backdrop-blur-sm bg-background/80">
                <p className="text-sm text-muted-foreground mb-2">وزن</p>
                <p className="text-2xl font-bold">{toPersianNumber(user.weight)}</p>
              </Card>
            </div>

            <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Shield className="text-primary" />
                اسپانسرها
              </h2>
              <div className="grid grid-cols-3 gap-4">
                {user.sponsors.map((sponsor, index) => (
                  <div
                    key={index}
                    className="neo p-4 rounded-xl flex flex-col items-center justify-center hover:scale-105 transition-all"
                  >
                    <img
                      src={sponsor.logo || "/placeholder.svg"}
                      alt={sponsor.name}
                      className="w-16 h-16 object-contain mb-2"
                    />
                    <p className="text-xs text-center font-semibold">{sponsor.name}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Achievements */}
            <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Award className="text-warning" />
                دستاوردها
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {user.achievements.map((achievement, index) => (
                  <div key={index} className="neo p-4 rounded-xl text-center hover:scale-105 transition-all">
                    <achievement.icon className="w-12 h-12 text-primary mx-auto mb-2" />
                    <p className="font-semibold text-sm">{achievement.title}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent activity */}
            <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
              <h2 className="text-2xl font-bold mb-6">فعالیت‌های اخیر</h2>
              <div className="space-y-4">
                {user.recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 neo-inset rounded-xl hover:scale-105 transition-all"
                  >
                    <div className="p-3 neo rounded-xl">
                      {activity.type === "competition" && <Trophy className="w-6 h-6 text-primary" />}
                      {activity.type === "purchase" && <CreditCard className="w-6 h-6 text-accent" />}
                      {activity.type === "training" && <TrendingUp className="w-6 h-6 text-success" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold mb-1">{activity.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar size={14} />
                        <span>{toPersianNumber(activity.date)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Users className="text-accent" />
                شناگران مرتبط
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedProfiles.map((profile) => (
                  <Link key={profile.id} href={`/swimmers/${profile.id}`}>
                    <div className="neo p-4 rounded-xl text-center hover:scale-105 transition-all cursor-pointer">
                      <img
                        src={profile.image || "/placeholder.svg"}
                        alt={profile.name}
                        className="w-20 h-20 rounded-full object-cover neo mx-auto mb-3"
                      />
                      <h3 className="font-bold mb-1">{profile.name}</h3>
                      <p className="text-xs text-muted-foreground">{profile.specialty}</p>
                      <Button size="sm" className="mt-3 neo bg-transparent w-full" variant="outline">
                        <UserPlus size={14} className="ml-1" />
                        دنبال کردن
                      </Button>
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          </div>
        </div>

        <Footer />
      </main>
    </div>
  )
}

function Star({ className, size }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}
