import { sql } from "@/lib/db"
import Link from "next/link"

export const dynamic = "force-dynamic"

async function getNews() {
  try {
    return await sql`
      SELECT * FROM news ORDER BY published_at DESC
    `
  } catch (error) {
    console.error("[v0] Get news error:", error)
    return []
  }
}

export default async function AdminNews() {
  const news = await getNews()

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="bi bi-newspaper me-2"></i>
          مدیریت اخبار
        </h2>
        <a href="/admin/news/new" className="btn btn-success">
          <i className="bi bi-plus-lg me-2"></i>
          خبر جدید
        </a>
      </div>

      {news.length === 0 && (
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          هیچ خبری ثبت نشده است. لطفاً ابتدا اسکریپت‌های SQL را اجرا کنید.
        </div>
      )}

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>عنوان</th>
                  <th>نویسنده</th>
                  <th>دسته‌بندی</th>
                  <th>بازدید</th>
                  <th>لایک</th>
                  <th>تاریخ انتشار</th>
                  <th>وضعیت</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {news.map((item: any) => (
                  <tr key={item.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <img
                          src={item.image_url || "/placeholder.svg?height=50&width=50"}
                          alt={item.title}
                          className="rounded me-2"
                          width="50"
                          height="50"
                          style={{ objectFit: "cover" }}
                        />
                        {item.title}
                      </div>
                    </td>
                    <td>{item.author}</td>
                    <td>
                      <span className="badge bg-info">{item.category}</span>
                    </td>
                    <td>
                      <i className="bi bi-eye me-1"></i>
                      {item.views}
                    </td>
                    <td>
                      <i className="bi bi-heart me-1"></i>
                      {item.likes}
                    </td>
                    <td>{new Date(item.published_at).toLocaleDateString("fa-IR")}</td>
                    <td>
                      <span className={`badge ${item.published ? "bg-success" : "bg-secondary"}`}>
                        {item.published ? "منتشر شده" : "پیش‌نویس"}
                      </span>
                    </td>
                    <td>
                      <Link href={`/admin/news/${item.id}`} className="btn btn-sm btn-outline-primary me-2">
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <Link href={`/news/${item.id}`} className="btn btn-sm btn-outline-info" target="_blank">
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
