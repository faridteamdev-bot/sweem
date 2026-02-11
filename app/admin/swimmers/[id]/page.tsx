"use client"

import { sql } from "@/lib/db"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

async function getSwimmer(id: string) {
  try {
    const result = await sql`SELECT * FROM swimmers WHERE id = ${id}`
    return result[0] || null
  } catch (error) {
    console.error("[v0] Get swimmer error:", error)
    return null
  }
}

async function updateSwimmer(formData: FormData) {
  "use server"
  const id = formData.get("id")
  const name = formData.get("name")
  const nameEn = formData.get("name_en")
  const age = formData.get("age")
  const gender = formData.get("gender")
  const height = formData.get("height") as string
  const weight = formData.get("weight") as string
  const specialty = formData.get("specialty")
  const club = formData.get("club")
  const coach = formData.get("coach")
  const bio = formData.get("bio")
  const status = formData.get("status")

  try {
    await sql`
      UPDATE swimmers 
      SET 
        name = ${name},
        name_en = ${nameEn},
        age = ${age},
        gender = ${gender},
        height = ${Number.parseFloat(height) || null},
        weight = ${Number.parseFloat(weight) || null},
        specialty = ${specialty},
        club = ${club},
        coach = ${coach},
        bio = ${bio},
        status = ${status},
        updated_at = NOW()
      WHERE id = ${id}
    `
    redirect("/admin/swimmers")
  } catch (error) {
    console.error("[v0] Update swimmer error:", error)
  }
}

async function deleteSwimmer(formData: FormData) {
  "use server"
  const id = formData.get("id") as string

  try {
    await sql`DELETE FROM swimmers WHERE id = ${id}`
    redirect("/admin/swimmers")
  } catch (error) {
    console.error("[v0] Delete swimmer error:", error)
    throw error
  }
}

export default async function EditSwimmer({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const swimmer = await getSwimmer(id)

  if (!swimmer) {
    return <div className="alert alert-danger">شناگر مورد نظر یافت نشد!</div>
  }

  return (
    <div>
      <h2 className="mb-4">
        <i className="bi bi-pencil me-2"></i>
        ویرایش شناگر
      </h2>

      <div className="card">
        <div className="card-body">
          <form action={updateSwimmer}>
            <input type="hidden" name="id" value={swimmer.id} />

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">نام فارسی</label>
                <input type="text" name="name" className="form-control" defaultValue={swimmer.name} required />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">نام انگلیسی</label>
                <input type="text" name="name_en" className="form-control" defaultValue={swimmer.name_en} />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">سن</label>
                <input type="number" name="age" className="form-control" defaultValue={swimmer.age} required />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">جنسیت</label>
                <select name="gender" className="form-select" defaultValue={swimmer.gender} required>
                  <option value="male">مرد</option>
                  <option value="female">زن</option>
                </select>
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">قد (سانتی‌متر)</label>
                <input type="number" name="height" className="form-control" step="0.01" defaultValue={swimmer.height} />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">وزن (کیلوگرم)</label>
                <input type="number" name="weight" className="form-control" step="0.01" defaultValue={swimmer.weight} />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">تخصص</label>
                <select name="specialty" className="form-select" defaultValue={swimmer.specialty} required>
                  <option value="آزاد">آزاد</option>
                  <option value="پروانه">پروانه</option>
                  <option value="قورباغه">قورباغه</option>
                  <option value="پشت">پشت</option>
                  <option value="مختلط">مختلط</option>
                </select>
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">باشگاه</label>
                <input type="text" name="club" className="form-control" defaultValue={swimmer.club} required />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">مربی</label>
                <input type="text" name="coach" className="form-control" defaultValue={swimmer.coach} />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">وضعیت</label>
                <select name="status" className="form-select" defaultValue={swimmer.status}>
                  <option value="active">فعال</option>
                  <option value="retired">بازنشسته</option>
                </select>
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">بیوگرافی</label>
                <textarea name="bio" className="form-control" rows={4} defaultValue={swimmer.bio} />
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-primary">
                  <i className="bi bi-check-lg me-2"></i>
                  ذخیره تغییرات
                </button>
                <a href="/admin/swimmers" className="btn btn-secondary ms-2">
                  <i className="bi bi-x-lg me-2"></i>
                  انصراف
                </a>
              </div>
            </div>
          </form>

          <hr className="my-4" />

          <form action={deleteSwimmer} className="d-inline">
            <input type="hidden" name="id" value={swimmer.id} />
            <button
              type="submit"
              className="btn btn-danger"
              onClick={(e) => !confirm("آیا مطمئن هستید؟") && e.preventDefault()}
            >
              <i className="bi bi-trash me-2"></i>
              حذف شناگر
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
