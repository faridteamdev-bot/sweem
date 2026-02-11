import { sql } from "@/lib/db"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

async function createNews(formData: FormData) {
  "use server"
  const title = formData.get("title") as string
  const summary = formData.get("summary") as string
  const content = formData.get("content") as string
  const category = formData.get("category") as string
  const author = formData.get("author") as string
  const imageUrl = formData.get("image_url") as string
  const published = formData.get("published") === "on"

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
      INSERT INTO news (title, slug, summary, content, category, author, image_url, published, published_at)
      VALUES (${title}, ${slug}, ${summary}, ${content}, ${category}, ${author}, ${imageUrl || null}, ${published}, NOW())
    `
    redirect("/admin/news")
  } catch (error) {
    console.error("[v0] Create news error:", error)
    throw error
  }
}

export default function NewNews() {
  return (
    <div>
      <h2 className="mb-4">
        <i className="bi bi-newspaper me-2"></i>
        افزودن خبر جدید
      </h2>

      <div className="card">
        <div className="card-body">
          <form action={createNews}>
            <div className="row">
              <div className="col-md-8 mb-3">
                <label className="form-label">عنوان خبر *</label>
                <input type="text" name="title" className="form-control" required />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">دسته‌بندی *</label>
                <select name="category" className="form-select" required>
                  <option value="">انتخاب کنید</option>
                  <option value="مسابقات">مسابقات</option>
                  <option value="اخبار ملی">اخبار ملی</option>
                  <option value="اخبار بین‌المللی">اخبار بین‌المللی</option>
                  <option value="آموزش">آموزش</option>
                  <option value="مصاحبه">مصاحبه</option>
                  <option value="رویداد">رویداد</option>
                </select>
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">خلاصه خبر *</label>
                <textarea name="summary" className="form-control" rows={2} required placeholder="خلاصه کوتاه خبر..." />
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">محتوای کامل خبر *</label>
                <textarea name="content" className="form-control" rows={10} required placeholder="محتوای کامل خبر..." />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">نویسنده *</label>
                <input type="text" name="author" className="form-control" required />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">لینک تصویر</label>
                <input type="url" name="image_url" className="form-control" placeholder="https://..." />
              </div>

              <div className="col-md-6 mb-3">
                <div className="form-check">
                  <input type="checkbox" name="published" className="form-check-input" id="published" defaultChecked />
                  <label className="form-check-label" htmlFor="published">
                    انتشار فوری
                  </label>
                </div>
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-success">
                  <i className="bi bi-check-lg me-2"></i>
                  ذخیره خبر
                </button>
                <a href="/admin/news" className="btn btn-secondary ms-2">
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
