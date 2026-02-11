import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowRight, Save, User, Mail, Phone, MapPin, Calendar, Camera } from "lucide-react"
import Link from "next/link"

export default function EditProfilePage() {
  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-4xl">
        <div className="flex items-center justify-between mb-6 animate__animated animate__fadeInDown">
          <h1 className="text-3xl md:text-4xl font-bold">ویرایش پروفایل</h1>
          <Link href="/profile">
            <Button variant="outline" className="neo rounded-xl bg-transparent">
              <ArrowRight size={20} className="ml-2" />
              بازگشت
            </Button>
          </Link>
        </div>

        <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
          <form className="space-y-8">
            {/* Avatar upload */}
            <div className="flex flex-col items-center gap-4 pb-8 border-b">
              <div className="relative">
                <img src="/male-swimmer.jpg" alt="Profile" className="w-32 h-32 rounded-full object-cover neo" />
                <button
                  type="button"
                  className="absolute bottom-0 right-0 p-3 bg-primary text-white rounded-full neo hover:scale-110 transition-all"
                >
                  <Camera size={20} />
                </button>
              </div>
              <div className="text-center">
                <h3 className="font-bold mb-1">تصویر پروفایل</h3>
                <p className="text-sm text-muted-foreground">برای بارگذاری تصویر جدید کلیک کنید</p>
              </div>
            </div>

            {/* Personal info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <User className="text-primary" />
                اطلاعات شخصی
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="flex items-center gap-2">
                    <User size={16} className="text-primary" />
                    نام
                  </Label>
                  <Input id="firstName" defaultValue="علی" className="neo-inset rounded-xl py-6" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName" className="flex items-center gap-2">
                    <User size={16} className="text-primary" />
                    نام خانوادگی
                  </Label>
                  <Input id="lastName" defaultValue="احمدی" className="neo-inset rounded-xl py-6" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail size={16} className="text-accent" />
                    ایمیل
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="ali.ahmadi@example.com"
                    className="neo-inset rounded-xl py-6"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone size={16} className="text-success" />
                    تلفن
                  </Label>
                  <Input id="phone" defaultValue="09123456789" className="neo-inset rounded-xl py-6" dir="ltr" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthDate" className="flex items-center gap-2">
                    <Calendar size={16} className="text-warning" />
                    تاریخ تولد
                  </Label>
                  <Input id="birthDate" defaultValue="1370/05/15" className="neo-inset rounded-xl py-6" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location" className="flex items-center gap-2">
                    <MapPin size={16} className="text-primary-light" />
                    شهر
                  </Label>
                  <Input id="location" defaultValue="تهران" className="neo-inset rounded-xl py-6" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">درباره من</Label>
                <Textarea
                  id="bio"
                  placeholder="چند خط درباره خودتان بنویسید..."
                  className="neo-inset rounded-xl min-h-32 resize-none"
                  defaultValue="شناگر حرفه‌ای با بیش از 10 سال تجربه"
                />
              </div>
            </div>

            {/* Swimming info */}
            <div className="space-y-6 pt-8 border-t">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Trophy className="text-warning" />
                اطلاعات شنا
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="specialty">تخصص</Label>
                  <Input id="specialty" defaultValue="شنای پروانه" className="neo-inset rounded-xl py-6" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="club">باشگاه</Label>
                  <Input id="club" defaultValue="انقلاب تهران" className="neo-inset rounded-xl py-6" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="coach">نام مربی</Label>
                  <Input id="coach" defaultValue="حسین رضایی" className="neo-inset rounded-xl py-6" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">سابقه (سال)</Label>
                  <Input id="experience" type="number" defaultValue="10" className="neo-inset rounded-xl py-6" />
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4 pt-6">
              <Button
                type="submit"
                className="flex-1 py-6 rounded-xl neo bg-gradient-to-l from-primary to-accent text-white hover:shadow-2xl transition-all"
              >
                <Save size={20} className="ml-2" />
                ذخیره تغییرات
              </Button>
              <Link href="/profile" className="flex-1">
                <Button type="button" variant="outline" className="w-full py-6 rounded-xl neo bg-transparent">
                  انصراف
                </Button>
              </Link>
            </div>
          </form>
        </Card>
      </main>
    </div>
  )
}

function Trophy({ className, size }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  )
}
