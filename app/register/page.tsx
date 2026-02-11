"use client"

import type React from "react"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { UserPlus, Mail, Lock, User, Phone } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Register form submitted:", formData)
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <div className="fixed inset-0 -z-20">
        <img src="/professional-swimmer-male.jpg" alt="Background" className="w-full h-full object-cover opacity-10" />
      </div>

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-md">
        <Card className="neo p-6 md:p-8 animate__animated animate__fadeInUp">
          <div className="text-center mb-6 md:mb-8 animate__animated animate__fadeIn">
            <div className="w-16 h-16 rounded-full neo-inset flex items-center justify-center mx-auto mb-4">
              <UserPlus className="text-primary" size={32} />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">ثبت نام در TSAIR</h1>
            <p className="text-sm md:text-base text-muted-foreground">به خانواده بزرگ شناگران ایران بپیوندید</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">نام و نام خانوادگی</Label>
              <div className="relative">
                <User className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  id="name"
                  type="text"
                  placeholder="نام کامل خود را وارد کنید"
                  className="pr-10 py-4 md:py-6 rounded-xl neo-inset"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">ایمیل</Label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  className="pr-10 py-4 md:py-6 rounded-xl neo-inset"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">شماره موبایل</Label>
              <div className="relative">
                <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  className="pr-10 py-4 md:py-6 rounded-xl neo-inset"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">رمز عبور</Label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  id="password"
                  type="password"
                  placeholder="رمز عبور قوی انتخاب کنید"
                  className="pr-10 py-4 md:py-6 rounded-xl neo-inset"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">تکرار رمز عبور</Label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="رمز عبور را دوباره وارد کنید"
                  className="pr-10 py-4 md:py-6 rounded-xl neo-inset"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full py-4 md:py-6 rounded-xl text-base md:text-lg neo">
              ثبت نام
              <UserPlus className="mr-2" size={20} />
            </Button>
          </form>

          <div className="mt-4 md:mt-6 text-center">
            <p className="text-sm md:text-base text-muted-foreground">
              قبلاً ثبت نام کرده‌اید؟{" "}
              <Link href="/login" className="text-primary hover:underline font-semibold">
                وارد شوید
              </Link>
            </p>
          </div>
        </Card>
      </main>
    </div>
  )
}
