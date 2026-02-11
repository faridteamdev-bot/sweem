"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Users, ShoppingBag, User, Trophy } from "lucide-react"

const navItems = [
  { href: "/", label: "خانه", icon: Home },
  { href: "/swimmers", label: "شناگران", icon: Users },
  { href: "/competitions", label: "مسابقات", icon: Trophy },
  { href: "/shop", label: "فروشگاه", icon: ShoppingBag },
  { href: "/profile", label: "پروفایل", icon: User },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="mx-auto px-4 w-full md:max-w-md">
        <div className="bg-background/95 backdrop-blur-lg border-t border-x border-border neo rounded-t-2xl">
          <div className="flex items-center justify-around py-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all ${
                    isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  <Icon size={24} className={isActive ? "animate__animated animate__pulse" : ""} />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
