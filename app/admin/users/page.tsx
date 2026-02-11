import { sql } from "@/lib/db"
import Link from "next/link"

export const dynamic = "force-dynamic"

async function getUsers() {
  try {
    return await sql`
      SELECT id, phone, name, email, role, created_at, avatar_url FROM users ORDER BY created_at DESC
    `
  } catch (error) {
    console.error("[v0] Get users error:", error)
    return []
  }
}

export default async function AdminUsers() {
  const users = await getUsers()

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="bi bi-people me-2"></i>
          مدیریت کاربران
        </h2>
      </div>

      {users.length === 0 && (
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          هیچ کاربری ثبت نشده است. لطفاً ابتدا اسکریپت‌های SQL را اجرا کنید.
        </div>
      )}

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>کاربر</th>
                  <th>شماره تلفن</th>
                  <th>ایمیل</th>
                  <th>نقش</th>
                  <th>تاریخ عضویت</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user: any) => (
                  <tr key={user.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <img
                          src={user.avatar_url || "/placeholder.svg?height=40&width=40"}
                          alt={user.name}
                          className="rounded-circle me-2"
                          width="40"
                          height="40"
                        />
                        {user.name || "کاربر"}
                      </div>
                    </td>
                    <td>{user.phone}</td>
                    <td>{user.email || "-"}</td>
                    <td>
                      <span className={`badge ${user.role === "admin" ? "bg-danger" : "bg-primary"}`}>
                        {user.role === "admin" ? "مدیر" : "کاربر"}
                      </span>
                    </td>
                    <td>{new Date(user.created_at).toLocaleDateString("fa-IR")}</td>
                    <td>
                      <Link href={`/profile/${user.id}`} className="btn btn-sm btn-outline-info" target="_blank">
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
