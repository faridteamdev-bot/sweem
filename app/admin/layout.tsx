import type React from "react"
import { redirect } from "next/navigation"
import { isAdmin } from "@/lib/actions/auth"

export const dynamic = "force-dynamic"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const admin = await isAdmin()

  if (!admin) {
    redirect("/auth")
  }

  return (
    <html lang="fa" dir="rtl">
      <head>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.rtl.min.css" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" async />
      </head>
      <body>
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container-fluid">
            <a className="navbar-brand" href="/admin">
              <i className="bi bi-speedometer2 me-2"></i>
              پنل مدیریت سوییم
            </a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto">
                <li className="nav-item">
                  <a className="nav-link" href="/admin/swimmers">
                    شناگران
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/admin/news">
                    اخبار
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/admin/competitions">
                    مسابقات
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/admin/products">
                    محصولات
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/admin/users">
                    کاربران
                  </a>
                </li>
              </ul>
              <ul className="navbar-nav">
                <li className="nav-item">
                  <a className="nav-link" href="/">
                    <i className="bi bi-house me-1"></i>
                    بازگشت به سایت
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <div className="container-fluid mt-4">{children}</div>
      </body>
    </html>
  )
}
