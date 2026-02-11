import { sql } from "@/lib/db"

export const dynamic = "force-dynamic"

async function getStats() {
  try {
    const swimmers = await sql`SELECT COUNT(*) as count FROM swimmers`.catch(() => [{ count: 0 }])
    const news = await sql`SELECT COUNT(*) as count FROM news`.catch(() => [{ count: 0 }])
    const products = await sql`SELECT COUNT(*) as count FROM products`.catch(() => [{ count: 0 }])
    const competitions = await sql`SELECT COUNT(*) as count FROM competitions`.catch(() => [{ count: 0 }])
    const users = await sql`SELECT COUNT(*) as count FROM users`.catch(() => [{ count: 0 }])
    const orders = await sql`SELECT COUNT(*) as count FROM orders`.catch(() => [{ count: 0 }])

    return {
      swimmers: Number(swimmers[0]?.count || 0),
      news: Number(news[0]?.count || 0),
      products: Number(products[0]?.count || 0),
      competitions: Number(competitions[0]?.count || 0),
      users: Number(users[0]?.count || 0),
      orders: Number(orders[0]?.count || 0),
    }
  } catch (error) {
    console.error("[v0] Get stats error:", error)
    return {
      swimmers: 0,
      news: 0,
      products: 0,
      competitions: 0,
      users: 0,
      orders: 0,
    }
  }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  return (
    <div className="row">
      <div className="col-12 mb-4">
        <h2>
          <i className="bi bi-speedometer2 me-2"></i>
          داشبورد مدیریت
        </h2>
      </div>

      {stats.swimmers === 0 && stats.news === 0 && (
        <div className="col-12 mb-4">
          <div className="alert alert-warning" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            توجه: جداول دیتابیس هنوز ایجاد نشده‌اند. لطفاً اسکریپت‌های SQL را از پوشه scripts اجرا کنید.
          </div>
        </div>
      )}

      <div className="col-md-4 col-lg-2 mb-4">
        <div className="card text-white bg-primary">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="card-title">شناگران</h6>
                <h3 className="mb-0">{stats.swimmers}</h3>
              </div>
              <i className="bi bi-person-badge fs-1"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-4 col-lg-2 mb-4">
        <div className="card text-white bg-success">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="card-title">اخبار</h6>
                <h3 className="mb-0">{stats.news}</h3>
              </div>
              <i className="bi bi-newspaper fs-1"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-4 col-lg-2 mb-4">
        <div className="card text-white bg-warning">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="card-title">محصولات</h6>
                <h3 className="mb-0">{stats.products}</h3>
              </div>
              <i className="bi bi-cart fs-1"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-4 col-lg-2 mb-4">
        <div className="card text-white bg-info">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="card-title">مسابقات</h6>
                <h3 className="mb-0">{stats.competitions}</h3>
              </div>
              <i className="bi bi-trophy fs-1"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-4 col-lg-2 mb-4">
        <div className="card text-white bg-danger">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="card-title">کاربران</h6>
                <h3 className="mb-0">{stats.users}</h3>
              </div>
              <i className="bi bi-people fs-1"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-4 col-lg-2 mb-4">
        <div className="card text-white bg-secondary">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="card-title">سفارشات</h6>
                <h3 className="mb-0">{stats.orders}</h3>
              </div>
              <i className="bi bi-bag-check fs-1"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="col-12">
        <div className="card">
          <div className="card-header">
            <h5 className="card-title mb-0">دسترسی سریع</h5>
          </div>
          <div className="card-body">
            <div className="row">
              <div className="col-md-3 mb-3">
                <a href="/admin/swimmers" className="btn btn-outline-primary w-100">
                  <i className="bi bi-person-badge me-2"></i>
                  مدیریت شناگران
                </a>
              </div>
              <div className="col-md-3 mb-3">
                <a href="/admin/news" className="btn btn-outline-success w-100">
                  <i className="bi bi-newspaper me-2"></i>
                  مدیریت اخبار
                </a>
              </div>
              <div className="col-md-3 mb-3">
                <a href="/admin/competitions" className="btn btn-outline-info w-100">
                  <i className="bi bi-trophy me-2"></i>
                  مدیریت مسابقات
                </a>
              </div>
              <div className="col-md-3 mb-3">
                <a href="/admin/products" className="btn btn-outline-warning w-100">
                  <i className="bi bi-cart me-2"></i>
                  مدیریت محصولات
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
