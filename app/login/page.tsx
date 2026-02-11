"use client"

import type React from "react"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LogIn, Phone, Lock, Shield } from "lucide-react"
import Link from "next/link"
import { toPersianNumber } from "@/lib/utils"

export default function LoginPage() {
  const [formData, setFormData] = useState({
    phone: "",
    otp: "",
  })
  const [otpSent, setOtpSent] = useState(false)

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Sending OTP to:", formData.phone)
    setOtpSent(true)
  }

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Verifying OTP:", formData.otp)
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <div className="fixed inset-0 -z-20">
        <img src="/female-athlete-swimming.jpg" alt="Background" className="w-full h-full object-cover opacity-10" />
      </div>

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-md">
        <Card className="neo p-6 md:p-8 animate__animated animate__fadeInUp">
          <div className="text-center mb-6 md:mb-8 animate__animated animate__fadeIn">
            <div className="w-16 h-16 rounded-full neo-inset flex items-center justify-center mx-auto mb-4">
              <LogIn className="text-primary" size={32} />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">ورود به Sweem</h1>
            <p className="text-sm md:text-base text-muted-foreground">به پلتفرم سوییم خوش آمدید</p>
          </div>

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4 md:space-y-6">
              <div className="space-y-2">
                <Label htmlFor="phone">شماره موبایل</Label>
                <div className="relative">
                  <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="09123456789"
                    className="pr-10 py-4 md:py-6 rounded-xl neo-inset"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    maxLength={11}
                  />
                </div>
                <p className="text-xs text-muted-foreground">کد تایید به شماره شما ارسال خواهد شد</p>
              </div>

              <Button type="submit" className="w-full py-4 md:py-6 rounded-xl text-base md:text-lg neo">
                ارسال کد تایید
                <Shield className="mr-2" size={20} />
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4 md:space-y-6">
              <div className="space-y-2">
                <Label htmlFor="otp">کد تایید</Label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                  <Input
                    id="otp"
                    type="text"
                    placeholder="کد 6 رقمی را وارد کنید"
                    className="pr-10 py-4 md:py-6 rounded-xl neo-inset text-center text-2xl tracking-widest"
                    value={formData.otp}
                    onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                    required
                    maxLength={6}
                  />
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  کد به شماره {toPersianNumber(formData.phone)} ارسال شد
                </p>
              </div>

              <Button type="submit" className="w-full py-4 md:py-6 rounded-xl text-base md:text-lg neo">
                تایید و ورود
                <LogIn className="mr-2" size={20} />
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full py-4 md:py-6 rounded-xl text-base neo bg-transparent"
                onClick={() => setOtpSent(false)}
              >
                تغییر شماره موبایل
              </Button>
            </form>
          )}

          <div className="mt-4 md:mt-6 text-center">
            <p className="text-sm md:text-base text-muted-foreground">
              حساب کاربری ندارید؟{" "}
              <Link href="/register" className="text-primary hover:underline font-semibold">
                ثبت نام کنید
              </Link>
            </p>
          </div>
        </Card>
      </main>
    </div>
  )
}
