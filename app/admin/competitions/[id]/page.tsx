"use client"

import { sql } from "@/lib/db"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

async function getCompetition(id: string) {
  try {
    const result = await sql`SELECT * FROM competitions WHERE id = ${id}`
    return result[0] || null
  } catch (error) {
    console.error("[v0] Get competition error:", error)
    return null
  }
}

async function updateCompetition(formData: FormData) {
  "use server"
  const id = formData.get("id") as string
  const title = formData.get("title") as string
  const description = formData.get("description") as string
  const location = formData.get("location") as string
  const startDate = formData.get("start_date") as string
  const endDate = formData.get("end_date") as string
  const level = formData.get("level") as string
  const type = formData.get("type") as string
  const gender = formData.get("gender") as string
  const status = formData.get("status") as string
  const maxParticipants = formData.get("max_participants") as string

  try {
    await sql`
      UPDATE competitions 
      SET 
        title = ${title},
        description = ${description},
        location = ${location},
        start_date = ${startDate},
        end_date = ${endDate},
        level = ${level},
        type = ${type},
        gender = ${gender},
        status = ${status},
        max_participants = ${Number.parseInt(maxParticipants) || null},
        updated_at = NOW()
      WHERE id = ${id}
    `
    redirect("/admin/competitions")
  } catch (error) {
    console.error("[v0] Update competition error:", error)
    throw error
  }
}

async function deleteCompetition(formData: FormData) {
  "use server"
  const id = formData.get("id") as string

  try {
    await sql`DELETE FROM competitions WHERE id = ${id}`
    redirect("/admin/competitions")
  } catch (error) {
    console.error("[v0] Delete competition error:", error)
    throw error
  }
}

export default async function EditCompetition({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const competition = await getCompetition(id)

  if (!competition) {
    return <div className="alert alert-danger">مسابقه مورد نظر یافت نشد!</div>
  }

  return (
    <div>
      <h2 className="mb-4">
        <i className="bi bi-pencil me-2"></i>
        ویرایش مسابقه
      </h2>

      <div className="card">
        <div className="card-body">
          <form action={updateCompetition}>
            <input type="hidden" name="id" value={competition.id} />

            <div className="row">
              <div className="col-md-8 mb-3">
                <label className="form-label">نام مسابقه</label>
                <input type="text" name="title" className="form-control" defaultValue={competition.title} required />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">سطح مسابقه</label>
                <select name="level" className="form-select" defaultValue={competition.level} required>
                  <option value="استانی">استانی</option>
                  <option value="ملی">ملی</option>
                  <option value="بین‌المللی">بین‌المللی</option>
                  <option value="المپیک">المپیک</option>
                  <option value="جهانی">جهانی</option>
                </select>
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">توضیحات</label>
                <textarea name="description" className="form-control" rows={3} defaultValue={competition.description} />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">مکان برگزاری</label>
                <input
                  type="text"
                  name="location"
                  className="form-control"
                  defaultValue={competition.location}
                  required
                />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">تاریخ شروع</label>
                <input
                  type="date"
                  name="start_date"
                  className="form-control"
                  defaultValue={competition.start_date?.split("T")[0]}
                  required
                />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">تاریخ پایان</label>
                <input
                  type="date"
                  name="end_date"
                  className="form-control"
                  defaultValue={competition.end_date?.split("T")[0]}
                  required
                />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">نوع مسابقه</label>
                <select name="type" className="form-select" defaultValue={competition.type}>
                  <option value="">انتخاب کنید</option>
                  <option value="آزاد">آزاد</option>
                  <option value="پروانه">پروانه</option>
                  <option value="قورباغه">قورباغه</option>
                  <option value="پشت">پشت</option>
                  <option value="مختلط">مختلط</option>
                </select>
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">جنسیت</label>
                <select name="gender" className="form-select" defaultValue={competition.gender}>
                  <option value="">انتخاب کنید</option>
                  <option value="مردان">مردان</option>
                  <option value="زنان">زنان</option>
                  <option value="مختلط">مختلط</option>
                </select>
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">وضعیت</label>
                <select name="status" className="form-select" defaultValue={competition.status} required>
                  <option value="upcoming">آینده</option>
                  <option value="ongoing">در حال برگزاری</option>
                  <option value="completed">پایان یافته</option>
                </select>
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">حداکثر شرکت‌کنندگان</label>
                <input
                  type="number"
                  name="max_participants"
                  className="form-control"
                  defaultValue={competition.max_participants}
                />
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-info">
                  <i className="bi bi-check-lg me-2"></i>
                  ذخیره تغییرات
                </button>
                <a href="/admin/competitions" className="btn btn-secondary ms-2">
                  <i className="bi bi-x-lg me-2"></i>
                  انصراف
                </a>
              </div>
            </div>
          </form>

          <hr className="my-4" />

          <form action={deleteCompetition} className="d-inline">
            <input type="hidden" name="id" value={competition.id} />
            <button
              type="submit"
              className="btn btn-danger"
              onClick={(e) => !confirm("آیا مطمئن هستید؟") && e.preventDefault()}
            >
              <i className="bi bi-trash me-2"></i>
              حذف مسابقه
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
