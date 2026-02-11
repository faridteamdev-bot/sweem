import { sql } from "@/lib/db"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

async function createCompetition(formData: FormData) {
  "use server"
  const title = formData.get("title") as string
  const description = formData.get("description") as string
  const location = formData.get("location") as string
  const startDate = formData.get("start_date") as string
  const endDate = formData.get("end_date") as string
  const level = formData.get("level") as string
  const type = formData.get("type") as string
  const gender = formData.get("gender") as string
  const maxParticipants = formData.get("max_participants") as string
  const registrationDeadline = formData.get("registration_deadline") as string
  const imageUrl = formData.get("image_url") as string

  // Generate slug from title
  const slug =
    title
      .toLowerCase()
      .replace(/[^\u0600-\u06FFa-z0-9\s]/g, "")
      .replace(/\s+/g, "-")
      .substring(0, 100) +
    "-" +
    Date.now()

  try {
    await sql`
      INSERT INTO competitions (title, slug, description, location, start_date, end_date, level, type, gender, max_participants, registration_deadline, image_url, status)
      VALUES (${title}, ${slug}, ${description}, ${location}, ${startDate}, ${endDate}, ${level}, ${type}, ${gender}, ${Number.parseInt(maxParticipants) || null}, ${registrationDeadline || null}, ${imageUrl || null}, 'upcoming')
    `
    redirect("/admin/competitions")
  } catch (error) {
    console.error("[v0] Create competition error:", error)
    throw error
  }
}

export default function NewCompetition() {
  return (
    <div>
      <h2 className="mb-4">
        <i className="bi bi-trophy me-2"></i>
        افزودن مسابقه جدید
      </h2>

      <div className="card">
        <div className="card-body">
          <form action={createCompetition}>
            <div className="row">
              <div className="col-md-8 mb-3">
                <label className="form-label">نام مسابقه *</label>
                <input type="text" name="title" className="form-control" required />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">سطح مسابقه *</label>
                <select name="level" className="form-select" required>
                  <option value="">انتخاب کنید</option>
                  <option value="استانی">استانی</option>
                  <option value="ملی">ملی</option>
                  <option value="بین‌المللی">بین‌المللی</option>
                  <option value="المپیک">المپیک</option>
                  <option value="جهانی">جهانی</option>
                </select>
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">توضیحات</label>
                <textarea name="description" className="form-control" rows={3} placeholder="توضیحات مسابقه..." />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">مکان برگزاری *</label>
                <input type="text" name="location" className="form-control" required placeholder="شهر، استخر" />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">تاریخ شروع *</label>
                <input type="date" name="start_date" className="form-control" required />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">تاریخ پایان *</label>
                <input type="date" name="end_date" className="form-control" required />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">نوع مسابقه</label>
                <select name="type" className="form-select">
                  <option value="">انتخاب کنید</option>
                  <option value="آزاد">آزاد</option>
                  <option value="پروانه">پروانه</option>
                  <option value="قورباغه">قورباغه</option>
                  <option value="پشت">پشت</option>
                  <option value="مختلط">مختلط</option>
                </select>
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">جنسیت</label>
                <select name="gender" className="form-select">
                  <option value="">انتخاب کنید</option>
                  <option value="مردان">مردان</option>
                  <option value="زنان">زنان</option>
                  <option value="مختلط">مختلط</option>
                </select>
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">حداکثر شرکت‌کنندگان</label>
                <input type="number" name="max_participants" className="form-control" min="1" />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">مهلت ثبت‌نام</label>
                <input type="date" name="registration_deadline" className="form-control" />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">لینک تصویر</label>
                <input type="url" name="image_url" className="form-control" placeholder="https://..." />
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-info">
                  <i className="bi bi-check-lg me-2"></i>
                  ذخیره مسابقه
                </button>
                <a href="/admin/competitions" className="btn btn-secondary ms-2">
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
