"use client"

import { sql } from "@/lib/db"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

async function getProduct(id: string) {
  try {
    const result = await sql`SELECT * FROM products WHERE id = ${id}`
    return result[0] || null
  } catch (error) {
    console.error("[v0] Get product error:", error)
    return null
  }
}

async function getCategories() {
  try {
    return await sql`SELECT * FROM product_categories ORDER BY name`
  } catch (error) {
    return []
  }
}

async function updateProduct(formData: FormData) {
  "use server"
  const id = formData.get("id") as string
  const name = formData.get("name") as string
  const description = formData.get("description") as string
  const price = formData.get("price") as string
  const discountPrice = formData.get("discount_price") as string
  const categoryId = formData.get("category_id") as string
  const stock = formData.get("stock") as string
  const brand = formData.get("brand") as string
  const published = formData.get("published") === "on"

  try {
    await sql`
      UPDATE products 
      SET 
        name = ${name},
        description = ${description},
        price = ${Number.parseFloat(price)},
        discount_price = ${Number.parseFloat(discountPrice) || null},
        category_id = ${Number.parseInt(categoryId) || null},
        stock = ${Number.parseInt(stock) || 0},
        brand = ${brand},
        published = ${published},
        updated_at = NOW()
      WHERE id = ${id}
    `
    redirect("/admin/products")
  } catch (error) {
    console.error("[v0] Update product error:", error)
    throw error
  }
}

async function deleteProduct(formData: FormData) {
  "use server"
  const id = formData.get("id") as string

  try {
    await sql`DELETE FROM products WHERE id = ${id}`
    redirect("/admin/products")
  } catch (error) {
    console.error("[v0] Delete product error:", error)
    throw error
  }
}

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)
  const categories = await getCategories()

  if (!product) {
    return <div className="alert alert-danger">محصول مورد نظر یافت نشد!</div>
  }

  return (
    <div>
      <h2 className="mb-4">
        <i className="bi bi-pencil me-2"></i>
        ویرایش محصول
      </h2>

      <div className="card">
        <div className="card-body">
          <form action={updateProduct}>
            <input type="hidden" name="id" value={product.id} />

            <div className="row">
              <div className="col-md-8 mb-3">
                <label className="form-label">نام محصول</label>
                <input type="text" name="name" className="form-control" defaultValue={product.name} required />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">دسته‌بندی</label>
                <select name="category_id" className="form-select" defaultValue={product.category_id}>
                  <option value="">بدون دسته‌بندی</option>
                  {categories.map((cat: any) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">توضیحات</label>
                <textarea name="description" className="form-control" rows={4} defaultValue={product.description} />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">قیمت (تومان)</label>
                <input type="number" name="price" className="form-control" defaultValue={product.price} required />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">قیمت با تخفیف</label>
                <input
                  type="number"
                  name="discount_price"
                  className="form-control"
                  defaultValue={product.discount_price}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">موجودی</label>
                <input type="number" name="stock" className="form-control" defaultValue={product.stock} />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">برند</label>
                <input type="text" name="brand" className="form-control" defaultValue={product.brand} />
              </div>

              <div className="col-md-6 mb-3">
                <div className="form-check mt-4">
                  <input
                    type="checkbox"
                    name="published"
                    className="form-check-input"
                    id="published"
                    defaultChecked={product.published}
                  />
                  <label className="form-check-label" htmlFor="published">
                    نمایش در فروشگاه
                  </label>
                </div>
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-warning">
                  <i className="bi bi-check-lg me-2"></i>
                  ذخیره تغییرات
                </button>
                <a href="/admin/products" className="btn btn-secondary ms-2">
                  <i className="bi bi-x-lg me-2"></i>
                  انصراف
                </a>
              </div>
            </div>
          </form>

          <hr className="my-4" />

          <form action={deleteProduct} className="d-inline">
            <input type="hidden" name="id" value={product.id} />
            <button
              type="submit"
              className="btn btn-danger"
              onClick={(e) => !confirm("آیا مطمئن هستید؟") && e.preventDefault()}
            >
              <i className="bi bi-trash me-2"></i>
              حذف محصول
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
