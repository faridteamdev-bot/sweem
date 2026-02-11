"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const slides = [
  {
    id: 1,
    title: "پلتفرم جامع انجمن شنای ایران",
    subtitle: "مدیریت شناگران، فروشگاه تجهیزات و آخرین اخبار",
    image: "/male-athlete-swimming.jpg",
    cta: "شروع کنید",
    link: "/register",
  },
  {
    id: 2,
    title: "تجهیزات حرفه‌ای شنا",
    subtitle: "بهترین برندها با کیفیت برتر",
    image: "/professional-swimming-goggles.jpg",
    cta: "خرید کنید",
    link: "/shop",
  },
  {
    id: 3,
    title: "شناگران برتر کشور",
    subtitle: "پروفایل کامل با رکوردها و دستاوردها",
    image: "/professional-swimmer-male.jpg",
    cta: "مشاهده شناگران",
    link: "/swimmers",
  },
]

export function HeroSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div className="relative h-[500px] md:h-[600px] neo rounded-3xl overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-700 ${
            index === current ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
          <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 animate__animated animate__fadeIn">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">{slide.title}</h2>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl drop-shadow-md">{slide.subtitle}</p>
            <Link href={slide.link}>
              <Button size="lg" className="text-lg px-8 py-6 rounded-xl neo bg-primary text-white">
                {slide.cta}
              </Button>
            </Link>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <Button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 neo rounded-full w-12 h-12 p-0"
        variant="ghost"
      >
        <ChevronLeft size={24} />
      </Button>
      <Button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 neo rounded-full w-12 h-12 p-0"
        variant="ghost"
      >
        <ChevronRight size={24} />
      </Button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${index === current ? "bg-white w-8" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  )
}
