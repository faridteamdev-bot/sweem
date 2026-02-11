import { sql } from "@/lib/db"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

async function createSwimmer(formData: FormData) {
  "use server"
  const name = formData.get("name") as string
  const nameEn = formData.get("name_en") as string
  const age = formData.get("age") as string
  const gender = formData.get("gender") as string
  const height = formData.get("height") as string
  const weight = formData.get("weight") as string
  const specialty = formData.get("specialty") as string
  const club = formData.get("club") as string
  const coach = formData.get("coach") as string
  const bio = formData.get("bio") as string
  const status = formData.get("status") as string

  try {
    await sql`
      INSERT INTO swimmers (name, name_en, age, gender, height, weight, specialty, club, coach, bio, status)
      VALUES (${name}, ${nameEn}, ${Number.parseInt(age)}, ${gender}, ${Number.parseFloat(height) || null}, ${Number.parseFloat(weight) || null}, ${specialty}, ${club}, ${coach}, ${bio}, ${status})
    `
    redirect("/admin/swimmers")
  } catch (error) {
    console.error("[v0] Create swimmer error:", error)
    throw error
  }
}

export default function NewSwimmer() {
  return (
    <div>
      <h2 className="mb-4">
        <i className="bi bi-person-plus me-2"></i>
        افزودن شناگر جدید
      </h2>

      <div className="card">
        <div className="card-body">
          <form action={createSwimmer}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">نام فارسی *</label>
                <input type="text" name="name" className="form-control" required />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">نام انگلیسی</label>
                <input type="text" name="name_en" className="form-control" />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">سن *</label>
                <input type="number" name="age" className="form-control" min="5" max="99" required />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">جنسیت *</label>
                <select name="gender" className="form-select" required>
                  <option value="">انتخاب کنید</option>
                  <option value="male">مرد</option>
                  <option value="female">زن</option>
                </select>
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">قد (سانتی‌متر)</label>
                <input type="number" name="height" className="form-control" step="0.01" />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">وزن (کیلوگرم)</label>
                <input type="number" name="weight" className="form-control" step="0.01" />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">تخصص *</label>
                <select name="specialty" className="form-select" required>
                  <option value="">انتخاب کنید</option>
                  <option value="آزاد">آزاد (Freestyle)</option>
                  <option value="پروانه">پروانه (Butterfly)</option>
                  <option value="قورباغه">قورباغه (Breaststroke)</option>
                  <option value="پشت">پشت (Backstroke)</option>
                  <option value="مختلط">مختلط (Medley)</option>
                </select>
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">باشگاه *</label>
                <input type="text" name="club" className="form-control" required />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">مربی</label>
                <input type="text" name="coach" className="form-control" />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">وضعیت</label>
                <select name="status" className="form-select">
                  <option value="active">فعال</option>
                  <option value="retired">بازنشسته</option>
                </select>
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">بیوگرافی</label>
                <textarea name="bio" className="form-control" rows={4} placeholder="معرفی کوتاه شناگر..." />
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-primary">
                  <i className="bi bi-check-lg me-2"></i>
                  ذخیره شناگر
                </button>
                <a href="/admin/swimmers" className="btn btn-secondary ms-2">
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
