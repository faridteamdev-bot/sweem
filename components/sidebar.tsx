"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Home, Users, ShoppingBag, Newspaper, UserPlus, Moon, Sun, Trophy, Clock } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

const menuItems = [
  { href: "/", label: "خانه", icon: Home },
  { href: "/swimmers", label: "شناگران", icon: Users },
  { href: "/competitions", label: "مسابقات", icon: Trophy },
  { href: "/timeline", label: "تایم لاین", icon: Clock },
  { href: "/shop", label: "فروشگاه", icon: ShoppingBag },
  { href: "/news", label: "اخبار", icon: Newspaper },
  { href: "/auth", label: "ورود / ثبت نام", icon: UserPlus },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleSidebar = () => setIsOpen(!isOpen)

  return (
    <>
      {/* Hamburger Button */}
      <Button
        onClick={toggleSidebar}
        className="fixed top-4 right-4 z-50 neo rounded-full w-12 h-12 p-0 flex items-center justify-center"
        variant="ghost"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </Button>

      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 animate-fade-in" onClick={toggleSidebar} />}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-72 neo z-40 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6 pt-20">
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center mb-3">
              <img src="/sweem-logo.png" alt="Sweem Logo" className="h-16 w-auto" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-l from-primary via-accent to-primary-light bg-clip-text text-transparent">
              Sweem | سوییم
            </h1>
            <p className="text-sm text-muted-foreground mt-2">پلتفرم جامع شنای ایران</p>
          </div>

          {/* Theme Toggle */}
          <div className="mb-4 pb-4 border-b border-border">
            <Button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-full flex items-center gap-3 justify-start neo"
              variant="ghost"
            >
              {mounted ? (
                <>
                  {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                  <span>{theme === "dark" ? "حالت روشن" : "حالت تاریک"}</span>
                </>
              ) : (
                <>
                  <Moon size={20} />
                  <span>تغییر تم</span>
                </>
              )}
            </Button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={toggleSidebar}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive ? "neo-inset text-primary" : "neo hover:neo-inset"
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-base">{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </aside>
    </>
  )
}
