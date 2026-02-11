import { Heart } from "lucide-react"
import { toPersianNumber } from "@/lib/utils"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="neo mt-20 py-8 text-center">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            ساخته شده با
            <Heart size={16} className="text-error fill-error animate__animated animate__heartBeat animate__infinite" />
            توسط تیم Sweem
          </p>
          <p className="text-xs text-muted-foreground">
            © {toPersianNumber(currentYear.toString())} Sweem | سوییم - تمامی حقوق محفوظ است
          </p>
          <p className="text-xs text-muted-foreground">پلتفرم جامع انجمن شنای جمهوری اسلامی ایران</p>
        </div>
      </div>
    </footer>
  )
}
