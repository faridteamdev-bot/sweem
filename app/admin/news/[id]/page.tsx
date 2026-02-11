"use client"

import { sql } from "@/lib/db"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

async function getNews(id: string) {
  try {
    const result = await sql`SELECT * FROM news WHERE id = ${id}`
    return result[0] || null
  } catch (error) {
    console.error("[v0] Get news error:", error)
    return null
  }
}

async function updateNews(formData: FormData) {
  "use server"
  const id = formData.get("id")
  const title = formData.get("title")
  const summary = formData.get("summary")
  const content = formData.get("content")
  const category = formData.get("category")
  const author = formData.get("author")
  const published = formData.get("published") === "on"

  try {
    await sql`
      UPDATE news 
      SET 
        title = ${title},
        summary = ${summary},
        content = ${content},
        category = ${category},
        author = ${author},
        published = ${published},
        updated_at = NOW()
      WHERE id = ${id}
    `
    redirect("/admin/news")
  } catch (error) {
    console.error("[v0] Update news error:", error)
  }
}

async function deleteNews(formData: FormData) {
  "use server"
  const id = formData.get("id") as string

  try {
    await sql`DELETE FROM news WHERE id = ${id}`
    redirect("/admin/news")
  } catch (error) {
    console.error("[v0] Delete news error:", error)
    throw error
  }
}

export default async function EditNews({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const news = await getNews(id)

  if (!news) {
    return <div className="alert alert-danger">خبر مورد نظر یافت نشد!</div>
  }

  return (
    <div>
      <h2 className="mb-4">
        <i className="bi bi-pencil me-2"></i>
        ویرایش خبر
      </h2>

      <div className="card">
        <div className="card-body">
          <form action={updateNews}>
            <input type="hidden" name="id" value={news.id} />

            <div className="row">
              <div className="col-md-8 mb-3">
                <label className="form-label">عنوان خبر</label>
                <input type="text" name="title" className="form-control" defaultValue={news.title} required />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">دسته‌بندی</label>
                <select name="category" className="form-select" defaultValue={news.category} required>
                  <option value="مسابقات">مسابقات</option>
                  <option value="اخبار ملی">اخبار ملی</option>
                  <option value="اخبار بین‌المللی">اخبار بین‌المللی</option>
                  <option value="آموزش">آموزش</option>
                  <option value="مصاحبه">مصاحبه</option>
                  <option value="رویداد">رویداد</option>
                </select>
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">خلاصه</label>
                <textarea name="summary" className="form-control" rows={2} defaultValue={news.summary} required />
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">محتوای کامل</label>
                <textarea name="content" className="form-control" rows={10} defaultValue={news.content} required />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">نویسنده</label>
                <input type="text" name="author" className="form-control" defaultValue={news.author} required />
              </div>

              <div className="col-md-6 mb-3">
                <div className="form-check mt-4">
                  <input
                    type="checkbox"
                    name="published"
                    className="form-check-input"
                    id="published"
                    defaultChecked={news.published}
                  />
                  <label className="form-check-label" htmlFor="published">
                    منتشر شده
                  </label>
                </div>
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-success">
                  <i className="bi bi-check-lg me-2"></i>
                  ذخیره تغییرات
                </button>
                <a href="/admin/news" className="btn btn-secondary ms-2">
                  <i className="bi bi-x-lg me-2"></i>
                  انصراف
                </a>
              </div>
            </div>
          </form>

          <hr className="my-4" />

          <form action={deleteNews} className="d-inline">
            <input type="hidden" name="id" value={news.id} />
            <button
              type="submit"
              className="btn btn-danger"
              onClick={(e) => !confirm("آیا مطمئن هستید؟") && e.preventDefault()}
            >
              <i className="bi bi-trash me-2"></i>
              حذف خبر
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
