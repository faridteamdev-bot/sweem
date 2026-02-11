import { sql } from "@/lib/db"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

async function getCategories() {
  try {
    return await sql`SELECT * FROM product_categories ORDER BY name`
  } catch (error) {
    console.error("[v0] Get categories error:", error)
    return []
  }
}

async function createProduct(formData: FormData) {
  "use server"
  const name = formData.get("name") as string
  const description = formData.get("description") as string
  const price = formData.get("price") as string
  const discountPrice = formData.get("discount_price") as string
  const categoryId = formData.get("category_id") as string
  const stock = formData.get("stock") as string
  const brand = formData.get("brand") as string
  const imageUrl = formData.get("image_url") as string
  const published = formData.get("published") === "on"

  // Generate slug from name
  const slug =
    name
      .toLowerCase()
      .replace(/[^\u0600-\u06FFa-z0-9\s]/g, "")
      .replace(/\s+/g, "-")
      .substring(0, 100) +
    "-" +
    Date.now()

  try {
    await sql`
      INSERT INTO products (name, slug, description, price, discount_price, category_id, stock, brand, image_url, published)
      VALUES (${name}, ${slug}, ${description}, ${Number.parseFloat(price)}, ${Number.parseFloat(discountPrice) || null}, ${Number.parseInt(categoryId) || null}, ${Number.parseInt(stock) || 0}, ${brand}, ${imageUrl || null}, ${published})
    `
    redirect("/admin/products")
  } catch (error) {
    console.error("[v0] Create product error:", error)
    throw error
  }
}

export default async function NewProduct() {
  const categories = await getCategories()

  return (
    <div>
      <h2 className="mb-4">
        <i className="bi bi-cart-plus me-2"></i>
        افزودن محصول جدید
      </h2>

      <div className="card">
        <div className="card-body">
          <form action={createProduct}>
            <div className="row">
              <div className="col-md-8 mb-3">
                <label className="form-label">نام محصول *</label>
                <input type="text" name="name" className="form-control" required />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">دسته‌بندی</label>
                <select name="category_id" className="form-select">
                  <option value="">بدون دسته‌بندی</option>
                  {categories.map((cat: any) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">توضیحات محصول</label>
                <textarea name="description" className="form-control" rows={4} placeholder="توضیحات کامل محصول..." />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">قیمت (تومان) *</label>
                <input type="number" name="price" className="form-control" min="0" required />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">قیمت با تخفیف (تومان)</label>
                <input type="number" name="discount_price" className="form-control" min="0" />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">موجودی</label>
                <input type="number" name="stock" className="form-control" min="0" defaultValue="0" />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">برند</label>
                <input type="text" name="brand" className="form-control" />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">لینک تصویر</label>
                <input type="url" name="image_url" className="form-control" placeholder="https://..." />
              </div>

              <div className="col-md-6 mb-3">
                <div className="form-check">
                  <input type="checkbox" name="published" className="form-check-input" id="published" defaultChecked />
                  <label className="form-check-label" htmlFor="published">
                    نمایش در فروشگاه
                  </label>
                </div>
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-warning">
                  <i className="bi bi-check-lg me-2"></i>
                  ذخیره محصول
                </button>
                <a href="/admin/products" className="btn btn-secondary ms-2">
                  <i className="bi bi-x-lg me-2"></i>
                  انصراف
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
