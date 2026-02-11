import { sql } from "@/lib/db"
import Link from "next/link"

export const dynamic = "force-dynamic"

async function getSwimmers() {
  try {
    return await sql`
      SELECT * FROM swimmers ORDER BY rank ASC, created_at DESC
    `
  } catch (error) {
    console.error("[v0] Get swimmers error:", error)
    return []
  }
}

export default async function AdminSwimmers() {
  const swimmers = await getSwimmers()

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="bi bi-person-badge me-2"></i>
          مدیریت شناگران
        </h2>
        <a href="/admin/swimmers/new" className="btn btn-primary">
          <i className="bi bi-plus-lg me-2"></i>
          شناگر جدید
        </a>
      </div>

      {swimmers.length === 0 && (
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          هیچ شناگری ثبت نشده است. لطفاً ابتدا اسکریپت‌های SQL را اجرا کنید.
        </div>
      )}

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>رتبه</th>
                  <th>نام</th>
                  <th>نام انگلیسی</th>
                  <th>سن</th>
                  <th>جنسیت</th>
                  <th>تخصص</th>
                  <th>باشگاه</th>
                  <th>وضعیت</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {swimmers.map((swimmer: any) => (
                  <tr key={swimmer.id}>
                    <td>{swimmer.rank || "-"}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <img
                          src={swimmer.avatar_url || "/placeholder.svg?height=40&width=40"}
                          alt={swimmer.name}
                          className="rounded-circle me-2"
                          width="40"
                          height="40"
                        />
                        {swimmer.name}
                      </div>
                    </td>
                    <td>{swimmer.name_en}</td>
                    <td>{swimmer.age}</td>
                    <td>{swimmer.gender === "male" ? "مرد" : "زن"}</td>
                    <td>{swimmer.specialty}</td>
                    <td>{swimmer.club}</td>
                    <td>
                      <span className={`badge ${swimmer.status === "active" ? "bg-success" : "bg-secondary"}`}>
                        {swimmer.status === "active" ? "فعال" : "بازنشسته"}
                      </span>
                    </td>
                    <td>
                      <Link href={`/admin/swimmers/${swimmer.id}`} className="btn btn-sm btn-outline-primary me-2">
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <Link href={`/swimmers/${swimmer.id}`} className="btn btn-sm btn-outline-info" target="_blank">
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
