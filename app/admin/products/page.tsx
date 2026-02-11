import { sql } from "@/lib/db"
import Link from "next/link"

export const dynamic = "force-dynamic"

async function getProducts() {
  try {
    return await sql`
      SELECT * FROM products ORDER BY created_at DESC
    `
  } catch (error) {
    console.error("[v0] Get products error:", error)
    return []
  }
}

export default async function AdminProducts() {
  const products = await getProducts()

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="bi bi-cart me-2"></i>
          مدیریت محصولات
        </h2>
        <a href="/admin/products/new" className="btn btn-warning">
          <i className="bi bi-plus-lg me-2"></i>
          محصول جدید
        </a>
      </div>

      {products.length === 0 && (
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          هیچ محصولی ثبت نشده است. لطفاً ابتدا اسکریپت‌های SQL را اجرا کنید.
        </div>
      )}

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>نام محصول</th>
                  <th>دسته‌بندی</th>
                  <th>قیمت</th>
                  <th>موجودی</th>
                  <th>فروش</th>
                  <th>امتیاز</th>
                  <th>وضعیت</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product: any) => (
                  <tr key={product.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <img
                          src={product.image_url || "/placeholder.svg?height=50&width=50"}
                          alt={product.name}
                          className="rounded me-2"
                          width="50"
                          height="50"
                          style={{ objectFit: "cover" }}
                        />
                        {product.name}
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-info">{product.category}</span>
                    </td>
                    <td>{Number(product.price).toLocaleString("fa-IR")} تومان</td>
                    <td>
                      <span
                        className={`badge ${product.stock > 10 ? "bg-success" : product.stock > 0 ? "bg-warning" : "bg-danger"}`}
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td>{product.sold || 0}</td>
                    <td>
                      <i className="bi bi-star-fill text-warning me-1"></i>
                      {product.rating}
                    </td>
                    <td>
                      <span className={`badge ${product.in_stock ? "bg-success" : "bg-danger"}`}>
                        {product.in_stock ? "موجود" : "ناموجود"}
                      </span>
                    </td>
                    <td>
                      <Link href={`/admin/products/${product.id}`} className="btn btn-sm btn-outline-primary me-2">
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <Link href={`/shop/${product.id}`} className="btn btn-sm btn-outline-info" target="_blank">
                        <i className="bi bi-eye"></i>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
