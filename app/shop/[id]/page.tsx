import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ImageSlider } from "@/components/image-slider"
import { ShoppingCart, Star, Heart, Share2, Package, TrendingUp, Shield, Truck, ArrowRight, Check } from "lucide-react"
import { toPersianNumber, formatPrice } from "@/lib/utils"
import Link from "next/link"
import { getProductById, getRelatedProducts } from "@/lib/actions/shop"
import { notFound } from "next/navigation"

export const dynamic = "force-dynamic"

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProductById(Number.parseInt(id))

  if (!product) {
    notFound()
  }

  const relatedProducts = await getRelatedProducts(product.id, product.category)

  const discountedPrice =
    product.discount_percentage > 0 ? product.price * (1 - product.discount_percentage / 100) : product.price

  let images = [product.image_url]
  try {
    if (product.images) {
      images = typeof product.images === "string" ? JSON.parse(product.images) : product.images
    }
  } catch (e) {
    images = [product.image_url]
  }

  let features: string[] = []
  try {
    if (product.features) {
      features = typeof product.features === "string" ? JSON.parse(product.features) : product.features
    }
  } catch (e) {
    features = []
  }

  let specifications: any[] = []
  try {
    if (product.specifications) {
      specifications =
        typeof product.specifications === "string" ? JSON.parse(product.specifications) : product.specifications
    }
  } catch (e) {
    specifications = []
  }

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      <Sidebar />

      <main className="container mx-auto px-4 py-8 md:py-20 max-w-7xl">
        <div className="flex items-center justify-between mb-6 animate__animated animate__fadeInDown">
          <Link href="/shop">
            <Button variant="outline" className="neo rounded-xl bg-transparent">
              <ArrowRight size={20} className="ml-2" />
              بازگشت به فروشگاه
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="neo rounded-xl bg-transparent">
              <Share2 size={20} />
            </Button>
            <Button variant="outline" size="icon" className="neo rounded-xl bg-transparent">
              <Heart size={20} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="animate__animated animate__fadeInRight">
            <ImageSlider images={images.filter(Boolean)} autoPlay={false} />

            {product.discount_percentage > 0 && (
              <div className="mt-4 neo p-4 rounded-xl bg-error/10 border-2 border-error/20">
                <div className="flex items-center gap-2">
                  <TrendingUp className="text-error" size={20} />
                  <span className="font-bold text-error">
                    پیشنهاد ویژه! {toPersianNumber(product.discount_percentage)}% تخفیف
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="animate__animated animate__fadeInLeft">
            <Card className="neo p-8 backdrop-blur-sm bg-background/80">
              <Badge className="mb-4">{product.category}</Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
              <p className="text-muted-foreground mb-6">{product.brand} برند</p>

              <div className="flex items-center gap-4 mb-6 pb-6 border-b">
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={
                        i < Math.floor(product.rating || 0) ? "fill-warning text-warning" : "text-muted-foreground"
                      }
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold">{toPersianNumber((product.rating || 0).toFixed(1))}</span>
                <span className="text-muted-foreground">({toPersianNumber(product.reviews_count || 0)} نظر)</span>
              </div>

              <div className="mb-6 pb-6 border-b">
                {product.discount_percentage > 0 ? (
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl text-muted-foreground line-through">
                        {formatPrice(product.price)} تومان
                      </span>
                      <Badge className="bg-error text-white text-sm px-3 py-1">
                        {toPersianNumber(product.discount_percentage)}% تخفیف
                      </Badge>
                    </div>
                    <div className="text-4xl font-bold text-primary">{formatPrice(discountedPrice)} تومان</div>
                  </div>
                ) : (
                  <div className="text-4xl font-bold text-primary">{formatPrice(product.price)} تومان</div>
                )}
              </div>

              {features.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4">ویژگی‌های محصول:</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {features.map((feature: string, index: number) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <Check size={16} className="text-success" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Button
                className="w-full py-6 text-lg rounded-xl neo bg-gradient-to-l from-primary to-accent text-white hover:shadow-2xl transition-all mb-4"
                disabled={product.stock_quantity <= 0}
              >
                <ShoppingCart size={24} className="ml-2" />
                {product.stock_quantity > 0 ? "افزودن به سبد خرید" : "ناموجود"}
              </Button>

              <div className="grid grid-cols-3 gap-3">
                <div className="neo p-3 rounded-xl text-center">
                  <Shield className="w-6 h-6 text-primary mx-auto mb-1" />
                  <div className="text-xs">ضمانت اصالت</div>
                </div>
                <div className="neo p-3 rounded-xl text-center">
                  <Truck className="w-6 h-6 text-accent mx-auto mb-1" />
                  <div className="text-xs">ارسال رایگان</div>
                </div>
                <div className="neo p-3 rounded-xl text-center">
                  <Package className="w-6 h-6 text-success mx-auto mb-1" />
                  <div className="text-xs">بسته‌بندی ویژه</div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
            <h2 className="text-2xl font-bold mb-4">توضیحات محصول</h2>
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          </Card>

          {specifications.length > 0 && (
            <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
              <h2 className="text-2xl font-bold mb-4">مشخصات فنی</h2>
              <div className="space-y-3">
                {specifications.map((spec: any, index: number) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                    <span className="text-muted-foreground">{spec.label}:</span>
                    <span className="font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {relatedProducts.length > 0 && (
          <Card className="neo p-8 animate__animated animate__fadeInUp backdrop-blur-sm bg-background/80">
            <h2 className="text-2xl font-bold mb-6">محصولات مرتبط</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedProducts.map((item) => (
                <Link key={item.id} href={`/shop/${item.id}`}>
                  <div className="neo rounded-xl overflow-hidden hover:scale-105 transition-all cursor-pointer">
                    <div className="aspect-square relative">
                      <img
                        src={item.image_url || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2 line-clamp-2">{item.name}</h3>
                      <div className="text-lg font-bold text-primary">{formatPrice(item.price)} تومان</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        )}
      </main>
    </div>
  )
}
