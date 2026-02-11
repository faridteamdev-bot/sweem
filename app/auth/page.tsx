"use client"

import type React from "react"
import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LogIn, Phone, Lock, UserPlus, User } from "lucide-react"
import { loginUser, registerUser } from "@/lib/actions/auth"

export default function AuthPage() {
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
    name: "",
    confirmPassword: "",
  })
  const [isRegister, setIsRegister] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    try {
      const result = await loginUser(formData.phone, formData.password)
      if (result.success) {
        setMessage({ type: "success", text: result.message })
        // Redirect to home or profile
        window.location.href = "/profile"
      } else {
        setMessage({ type: "error", text: result.message })
      }
    } catch (error) {
      setMessage({ type: "error", text: "خطا در ورود" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: "error", text: "رمز عبور و تکرار آن مطابقت ندارند" })
      setIsLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setMessage({ type: "error", text: "رمز عبور باید حداقل 6 کاراکتر باشد" })
      setIsLoading(false)
      return
    }

    try {
      const result = await registerUser(formData.phone, formData.password, formData.name)
      if (result.success) {
        setMessage({ type: "success", text: result.message })
        // Redirect to profile
        window.location.href = "/profile"
      } else {
        setMessage({ type: "error", text: result.message })
      }
    } catch (error) {
      setMessage({ type: "error", text: "خطا در ثبت نام" })
    } finally {
      setIsLoading(false)
    }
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
              {isRegister ? (
                <UserPlus className="text-primary" size={32} />
              ) : (
                <LogIn className="text-primary" size={32} />
              )}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">{isRegister ? "ثبت نام در Sweem" : "ورود به Sweem"}</h1>
            <p className="text-sm md:text-base text-muted-foreground">
              {isRegister ? "به خانواده بزرگ شناگران ایران بپیوندید" : "به پلتفرم سوییم خوش آمدید"}
            </p>
          </div>

          {message && (
            <div
              className={`mb-4 p-3 rounded-lg text-sm ${
                message.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
            >
              {message.text}
            </div>
          )}

          <form onSubmit={isRegister ? handleRegister : handleLogin} className="space-y-4 md:space-y-6">
            {isRegister && (
              <div className="space-y-2">
                <Label htmlFor="name">نام و نام خانوادگی</Label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                  <Input
                    id="name"
                    type="text"
                    placeholder="نام خود را وارد کنید"
                    className="pr-10 py-4 md:py-6 rounded-xl neo-inset"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
              </div>
            )}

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
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">رمز عبور</Label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  id="password"
                  type="password"
                  placeholder={isRegister ? "حداقل 6 کاراکتر" : "رمز عبور خود را وارد کنید"}
                  className="pr-10 py-4 md:py-6 rounded-xl neo-inset"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  minLength={6}
                />
              </div>
            </div>

            {isRegister && (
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
                    minLength={6}
                  />
                </div>
              </div>
            )}

            <Button
              type="submit"
              className="w-full py-4 md:py-6 rounded-xl text-base md:text-lg neo"
              disabled={isLoading}
            >
              {isLoading ? "در حال پردازش..." : isRegister ? "ثبت نام" : "ورود"}
              {!isLoading &&
                (isRegister ? <UserPlus className="mr-2" size={20} /> : <LogIn className="mr-2" size={20} />)}
            </Button>
          </form>

          <div className="mt-4 md:mt-6 text-center">
            <p className="text-sm md:text-base text-muted-foreground">
              {isRegister ? "قبلاً ثبت نام کرده‌اید؟" : "حساب کاربری ندارید؟"}{" "}
              <button
                onClick={() => {
                  setIsRegister(!isRegister)
                  setMessage(null)
                }}
                className="text-primary hover:underline font-semibold"
                type="button"
              >
                {isRegister ? "وارد شوید" : "ثبت نام کنید"}
              </button>
            </p>
          </div>
        </Card>
      </main>
    </div>
  )
}
