import { sql } from "@/lib/db"
import Link from "next/link"

export const dynamic = "force-dynamic"

async function getCompetitions() {
  try {
    return await sql`
      SELECT * FROM competitions ORDER BY date DESC
    `
  } catch (error) {
    console.error("[v0] Get competitions error:", error)
    return []
  }
}

export default async function AdminCompetitions() {
  const competitions = await getCompetitions()

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="bi bi-trophy me-2"></i>
          مدیریت مسابقات
        </h2>
        <a href="/admin/competitions/new" className="btn btn-info">
          <i className="bi bi-plus-lg me-2"></i>
          مسابقه جدید
        </a>
      </div>

      {competitions.length === 0 && (
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          هیچ مسابقه‌ای ثبت نشده است. لطفاً ابتدا اسکریپت‌های SQL را اجرا کنید.
        </div>
      )}

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>نام مسابقه</th>
                  <th>مکان</th>
                  <th>تاریخ</th>
                  <th>سطح</th>
                  <th>شرکت‌کنندگان</th>
                  <th>وضعیت</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {competitions.map((comp: any) => (
                  <tr key={comp.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <img
                          src={comp.image_url || "/placeholder.svg?height=50&width=50"}
                          alt={comp.title}
                          className="rounded me-2"
                          width="50"
                          height="50"
                          style={{ objectFit: "cover" }}
                        />
                        {comp.title}
                      </div>
                    </td>
                    <td>{comp.location}</td>
                    <td>{new Date(comp.date).toLocaleDateString("fa-IR")}</td>
                    <td>
                      <span className="badge bg-primary">{comp.level}</span>
                    </td>
                    <td>{comp.participants || 0}</td>
                    <td>
                      <span
                        className={`badge ${comp.status === "upcoming" ? "bg-warning" : comp.status === "ongoing" ? "bg-success" : "bg-secondary"}`}
                      >
                        {comp.status === "upcoming"
                          ? "آینده"
                          : comp.status === "ongoing"
                            ? "در حال برگزاری"
                            : "پایان یافته"}
                      </span>
                    </td>
                    <td>
                      <Link href={`/admin/competitions/${comp.id}`} className="btn btn-sm btn-outline-primary me-2">
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <Link href={`/competitions/${comp.id}`} className="btn btn-sm btn-outline-info" target="_blank">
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
