import { Sidebar } from "@/components/sidebar"
import { HeroSlider } from "@/components/hero-slider"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowLeft,
  Trophy,
  Users,
  ShoppingBag,
  TrendingUp,
  Star,
  Award,
  Zap,
  Target,
  Clock,
  Calendar,
  Phone,
  UserPlus,
} from "lucide-react"
import Link from "next/link"
import { toPersianNumber } from "@/lib/utils"

export default function HomePage() {
  return (
    <div className="min-h-screen relative">
      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <section className="mb-12 md:mb-20 animate__animated animate__fadeInDown">
          <HeroSlider />
        </section>

        <section className="mb-12 md:mb-20 animate__animated animate__fadeInUp">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <Link href="/register" className="block">
              <Card className="neo p-6 md:p-8 text-center hover:scale-105 transition-all cursor-pointer group">
                <div className="w-16 h-16 mx-auto rounded-2xl neo-inset flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <UserPlus className="text-primary" size={32} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-2">ثبت نام شناگر</h3>
                <p className="text-muted-foreground mb-4">همین الان عضو شوید</p>
                <Button className="w-full neo">
                  شروع کنید
                  <ArrowLeft className="mr-2" size={18} />
                </Button>
              </Card>
            </Link>

            <Link href="/shop" className="block">
              <Card className="neo p-6 md:p-8 text-center hover:scale-105 transition-all cursor-pointer group">
                <div className="w-16 h-16 mx-auto rounded-2xl neo-inset flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <ShoppingBag className="text-accent" size={32} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-2">فروشگاه آنلاین</h3>
                <p className="text-muted-foreground mb-4">تجهیزات حرفه‌ای</p>
                <Button className="w-full neo">
                  مشاهده محصولات
                  <ArrowLeft className="mr-2" size={18} />
                </Button>
              </Card>
            </Link>

            <Link href="/competitions" className="block">
              <Card className="neo p-6 md:p-8 text-center hover:scale-105 transition-all cursor-pointer group">
                <div className="w-16 h-16 mx-auto rounded-2xl neo-inset flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Trophy className="text-primary-light" size={32} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-2">مسابقات</h3>
                <p className="text-muted-foreground mb-4">رویدادهای آینده</p>
                <Button className="w-full neo">
                  مشاهده مسابقات
                  <ArrowLeft className="mr-2" size={18} />
                </Button>
              </Card>
            </Link>
          </div>
        </section>

        <section className="mb-12 md:mb-20 animate__animated animate__fadeInUp">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">گالری تصاویر</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="neo rounded-2xl overflow-hidden hover:scale-105 transition-transform">
              <img src="/male-swimmer.jpg" alt="شناگر حرفه‌ای" className="w-full h-48 object-cover" />
            </div>
            <div className="neo rounded-2xl overflow-hidden hover:scale-105 transition-transform">
              <img src="/female-swimmer.jpg" alt="شناگر زن" className="w-full h-48 object-cover" />
            </div>
            <div className="neo rounded-2xl overflow-hidden hover:scale-105 transition-transform">
              <img src="/professional-swimmer-male.jpg" alt="مسابقات شنا" className="w-full h-48 object-cover" />
            </div>
            <div className="neo rounded-2xl overflow-hidden hover:scale-105 transition-transform">
              <img src="/professional-swimmer-female.jpg" alt="شنا حرفه‌ای" className="w-full h-48 object-cover" />
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-20 animate__animated animate__fadeIn">
          <Card className="neo p-6 hover:scale-105 transition-transform cursor-pointer">
            <div className="w-12 h-12 rounded-xl neo-inset flex items-center justify-center mb-4">
              <Users className="text-primary" size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-2">پروفایل شناگران</h3>
            <p className="text-sm md:text-base text-muted-foreground">مدیریت اطلاعات و رکوردهای شناگران حرفه‌ای</p>
          </Card>

          <Card className="neo p-6 hover:scale-105 transition-transform cursor-pointer">
            <div className="w-12 h-12 rounded-xl neo-inset flex items-center justify-center mb-4">
              <ShoppingBag className="text-accent" size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-2">فروشگاه تخصصی</h3>
            <p className="text-sm md:text-base text-muted-foreground">تجهیزات و لوازم شنا با بهترین کیفیت</p>
          </Card>

          <Card className="neo p-6 hover:scale-105 transition-transform cursor-pointer">
            <div className="w-12 h-12 rounded-xl neo-inset flex items-center justify-center mb-4">
              <Trophy className="text-primary-light" size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-2">مسابقات</h3>
            <p className="text-sm md:text-base text-muted-foreground">اطلاعات مسابقات ملی و بین‌المللی</p>
          </Card>

          <Card className="neo p-6 hover:scale-105 transition-transform cursor-pointer">
            <div className="w-12 h-12 rounded-xl neo-inset flex items-center justify-center mb-4">
              <TrendingUp className="text-success" size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-2">آمار و رکوردها</h3>
            <p className="text-sm md:text-base text-muted-foreground">تحلیل عملکرد و رکوردهای شخصی</p>
          </Card>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-20 animate__animated animate__fadeInRight">
          <Card className="neo p-6 text-center hover:scale-105 transition-transform">
            <Star className="w-12 h-12 text-warning mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">دستاوردها</h3>
            <p className="text-muted-foreground">بیش از {toPersianNumber("150")} مدال طلا</p>
          </Card>
          <Card className="neo p-6 text-center hover:scale-105 transition-transform">
            <Award className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">رکوردها</h3>
            <p className="text-muted-foreground">{toPersianNumber("85")} رکورد ملی جدید</p>
          </Card>
          <Card className="neo p-6 text-center hover:scale-105 transition-transform">
            <Zap className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">تیم ملی</h3>
            <p className="text-muted-foreground">{toPersianNumber("45")} شناگر تیم ملی</p>
          </Card>
        </section>

        {/* Stats Section */}
        <section className="neo rounded-3xl p-8 md:p-12 mb-12 md:mb-20 animate__animated animate__fadeInLeft">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            <div>
              <div className="text-3xl md:text-5xl font-bold text-primary mb-2">{toPersianNumber("1200")}+</div>
              <div className="text-sm md:text-base text-muted-foreground">شناگر ثبت شده</div>
            </div>
            <div>
              <div className="text-3xl md:text-5xl font-bold text-accent mb-2">{toPersianNumber("350")}+</div>
              <div className="text-sm md:text-base text-muted-foreground">محصول فروشگاه</div>
            </div>
            <div>
              <div className="text-3xl md:text-5xl font-bold text-primary-light mb-2">{toPersianNumber("85")}+</div>
              <div className="text-sm md:text-base text-muted-foreground">مسابقات برگزار شده</div>
            </div>
            <div>
              <div className="text-3xl md:text-5xl font-bold text-success mb-2">{toPersianNumber("24/7")}</div>
              <div className="text-sm md:text-base text-muted-foreground">پشتیبانی آنلاین</div>
            </div>
          </div>
        </section>

        <section className="mb-12 md:mb-20 animate__animated animate__fadeInUp">
          <div className="neo rounded-3xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-4xl font-bold mb-4">همین حالا عضو خانواده TSAIR شوید</h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                با ثبت نام در پلتفرم، به جامعه بزرگ شناگران حرفه‌ای ایران بپیوندید و از امکانات ویژه بهره‌مند شوید
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <Card className="neo p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl neo-inset flex items-center justify-center flex-shrink-0">
                  <Target className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">هدفمند و حرفه‌ای</h4>
                  <p className="text-sm text-muted-foreground">برنامه‌های تمرینی اختصاصی</p>
                </div>
              </Card>

              <Card className="neo p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl neo-inset flex items-center justify-center flex-shrink-0">
                  <Clock className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">دسترسی ۲۴ ساعته</h4>
                  <p className="text-sm text-muted-foreground">پشتیبانی در هر زمان</p>
                </div>
              </Card>

              <Card className="neo p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl neo-inset flex items-center justify-center flex-shrink-0">
                  <Calendar className="text-primary-light" size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">رویدادهای منظم</h4>
                  <p className="text-sm text-muted-foreground">مسابقات و کارگاه‌های آموزشی</p>
                </div>
              </Card>

              <Card className="neo p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl neo-inset flex items-center justify-center flex-shrink-0">
                  <Phone className="text-success" size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">پشتیبانی تخصصی</h4>
                  <p className="text-sm text-muted-foreground">مشاوره رایگان با مربیان</p>
                </div>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/register">
                <Button
                  size="lg"
                  className="text-base md:text-lg px-8 md:px-12 py-4 md:py-6 rounded-xl neo w-full sm:w-auto"
                >
                  ثبت نام رایگان
                  <ArrowLeft className="mr-2" size={20} />
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base md:text-lg px-8 md:px-12 py-4 md:py-6 rounded-xl neo w-full sm:w-auto bg-transparent"
                >
                  ورود به حساب
                </Button>
              </Link>
              <Link href="/swimmers">
                <Button
                  size="lg"
                  variant="ghost"
                  className="text-base md:text-lg px-8 md:px-12 py-4 md:py-6 rounded-xl neo w-full sm:w-auto"
                >
                  مشاهده شناگران
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
