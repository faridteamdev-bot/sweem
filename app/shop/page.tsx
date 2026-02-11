import { Sidebar } from "@/components/sidebar"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ImageSlider } from "@/components/image-slider"
import { Search, ShoppingCart, Star, Package, TrendingUp, DollarSign, Users, Filter } from "lucide-react"
import { toPersianNumber, formatPrice } from "@/lib/utils"
import Link from "next/link"
import { getAllProducts, getProductCategories, getShopStats } from "@/lib/actions/shop"

export const dynamic = "force-dynamic"

const sliderImages = [
  "/professional-swimming-goggles.jpg",
  "/silicone-swim-cap.jpg",
  "/swimming-hand-paddles.jpg",
  "/mens-racing-swimsuit.jpg",
]

export default async function ShopPage() {
  const products = await getAllProducts()
  const categories = await getProductCategories()
  const stats = await getShopStats()

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <div className="neo rounded-3xl p-6 md:p-10 mb-8 animate__animated animate__fadeInDown backdrop-blur-sm bg-background/80">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-6">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-l from-primary via-accent to-primary-light bg-clip-text text-transparent">
                فروشگاه تجهیزات شنا
              </h1>
              <p className="text-base md:text-lg text-muted-foreground">
                بهترین تجهیزات و لوازم شنا با کیفیت حرفه‌ای و قیمت مناسب
              </p>
            </div>
            <Button className="neo rounded-xl px-6 py-6 bg-gradient-to-l from-primary to-accent text-white">
              <ShoppingCart size={20} className="ml-2" />
              سبد خرید ({toPersianNumber(0)})
            </Button>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                placeholder="جستجوی محصول، برند، دسته‌بندی..."
                className="pr-12 py-6 rounded-xl neo-inset text-lg"
              />
            </div>
            <Button variant="outline" className="neo rounded-xl px-6 bg-transparent">
              <Filter size={20} className="ml-2" />
              فیلتر
            </Button>
          </div>
        </div>

        <Card className="neo p-6 mb-8 animate__animated animate__fadeIn backdrop-blur-sm bg-background/80">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Package className="text-primary" />
            دسته‌بندی محصولات
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant="outline"
                className="neo rounded-xl bg-transparent flex flex-col items-center gap-2 h-auto py-4"
              >
                <span className="font-bold">{category.name}</span>
                <Badge variant="secondary" className="text-xs">
                  {toPersianNumber(category.count)}
                </Badge>
              </Button>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-4 mb-8 animate__animated animate__fadeIn">
          <Card className="neo p-3 md:p-6 hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <div className="p-2 md:p-3 neo rounded-xl">
                <Package className="w-6 md:w-8 h-6 md:h-8 text-primary" />
              </div>
              <div className="text-center md:text-right">
                <p className="text-xs md:text-sm text-muted-foreground">محصولات</p>
                <h3 className="text-lg md:text-2xl font-bold">{toPersianNumber(stats.totalProducts)}+</h3>
              </div>
            </div>
          </Card>
          <Card className="neo p-3 md:p-6 hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <div className="p-2 md:p-3 neo rounded-xl">
                <Users className="w-6 md:w-8 h-6 md:h-8 text-accent" />
              </div>
              <div className="text-center md:text-right">
                <p className="text-xs md:text-sm text-muted-foreground">مشتریان</p>
                <h3 className="text-lg md:text-2xl font-bold">{toPersianNumber(stats.totalOrders)}+</h3>
              </div>
            </div>
          </Card>
          <Card className="neo p-3 md:p-6 hover:scale-105 transition-all backdrop-blur-sm bg-background/80">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <div className="p-2 md:p-3 neo rounded-xl">
                <TrendingUp className="w-6 md:w-8 h-6 md:h-8 text-success" />
              </div>
              <div className="text-center md:text-right">
                <p className="text-xs md:text-sm text-muted-foreground">رضایت</p>
                <h3 className="text-lg md:text-2xl font-bold">{toPersianNumber(98)}%</h3>
              </div>
            </div>
          </Card>
          <Card className="neo p-3 md:p-6 hover:scale-105 transition-all backdrop-blur-sm bg-background/80 col-span-3 md:col-span-1">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <div className="p-2 md:p-3 neo rounded-xl">
                <DollarSign className="w-6 md:w-8 h-6 md:h-8 text-warning" />
              </div>
              <div className="text-center md:text-right">
                <p className="text-xs md:text-sm text-muted-foreground">تخفیف‌ها</p>
                <h3 className="text-lg md:text-2xl font-bold">{toPersianNumber(stats.activeDiscounts)}%</h3>
              </div>
            </div>
          </Card>
        </div>

        <div className="mb-8 animate__animated animate__fadeInUp">
          <ImageSlider images={sliderImages} autoPlay interval={4000} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <Link key={product.id} href={`/shop/${product.id}`}>
              <Card
                className={`neo overflow-hidden hover:scale-105 hover:shadow-2xl transition-all cursor-pointer animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80 group`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square relative overflow-hidden bg-muted">
                  <img
                    src={product.image_url || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {product.discount_percentage > 0 && (
                    <div className="absolute top-4 right-4 bg-error text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      {toPersianNumber(product.discount_percentage)}% تخفیف
                    </div>
                  )}

                  {product.stock_quantity <= 0 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="bg-error text-white px-6 py-3 rounded-xl font-bold">ناموجود</div>
                    </div>
                  )}

                  <div className="absolute bottom-4 right-4 bg-primary/90 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {product.brand}
                  </div>
                </div>

                <div className="p-6">
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {product.category}
                  </Badge>
                  <h3 className="text-xl font-bold mb-3">{product.name}</h3>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={
                            i < Math.floor(product.rating || 0) ? "fill-warning text-warning" : "text-muted-foreground"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({toPersianNumber((product.rating || 0).toFixed(1))})
                    </span>
                    <span className="text-sm text-muted-foreground">
                      • {toPersianNumber(product.reviews_count || 0)} نظر
                    </span>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      {product.discount_percentage > 0 ? (
                        <div className="flex flex-col">
                          <span className="text-sm text-muted-foreground line-through">
                            {formatPrice(product.price)} تومان
                          </span>
                          <span className="text-2xl font-bold text-primary">
                            {formatPrice(product.price * (1 - product.discount_percentage / 100))} تومان
                          </span>
                        </div>
                      ) : (
                        <span className="text-2xl font-bold text-primary">{formatPrice(product.price)} تومان</span>
                      )}
                    </div>

                    <Button
                      className="rounded-xl neo w-full bg-gradient-to-l from-primary to-accent text-white disabled:opacity-50"
                      disabled={product.stock_quantity <= 0}
                    >
                      <ShoppingCart size={18} className="ml-2" />
                      {product.stock_quantity > 0 ? "افزودن به سبد" : "ناموجود"}
                    </Button>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {products.length === 0 && (
          <Card className="neo p-12 text-center">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">هنوز محصولی ثبت نشده است</h3>
            <p className="text-muted-foreground">لطفا دیتابیس را seed کنید یا از پنل ادمین محصول اضافه کنید</p>
          </Card>
        )}

        <Footer />
      </main>
    </div>
  )
}
