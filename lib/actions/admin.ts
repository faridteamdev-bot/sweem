"use server"

import { sql } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

// ==================== SWIMMERS ====================

export async function createSwimmer(formData: FormData) {
  try {
    const name = formData.get("name") as string
    const specialty = formData.get("specialty") as string
    const club = formData.get("club") as string
    const coach = formData.get("coach") as string
    const age = formData.get("age") as string
    const gender = formData.get("gender") as string
    const city = formData.get("city") as string
    const bio = formData.get("bio") as string

    await sql`
      INSERT INTO swimmers (name, full_name, specialty, club, coach, age, gender, city, bio, status)
      VALUES (${name}, ${name}, ${specialty}, ${club}, ${coach}, ${Number.parseInt(age) || null}, ${gender}, ${city}, ${bio}, 'active')
    `

    revalidatePath("/admin/swimmers")
  } catch (error) {
    console.error("[v0] Create swimmer error:", error)
    throw error
  }
  redirect("/admin/swimmers")
}

export async function updateSwimmer(id: number, formData: FormData) {
  try {
    const name = formData.get("name") as string
    const specialty = formData.get("specialty") as string
    const club = formData.get("club") as string
    const coach = formData.get("coach") as string
    const age = formData.get("age") as string
    const gender = formData.get("gender") as string
    const city = formData.get("city") as string
    const bio = formData.get("bio") as string

    await sql`
      UPDATE swimmers 
      SET name = ${name}, full_name = ${name}, specialty = ${specialty}, club = ${club}, 
          coach = ${coach}, age = ${Number.parseInt(age) || null}, gender = ${gender}, city = ${city}, bio = ${bio},
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
    `

    revalidatePath("/admin/swimmers")
  } catch (error) {
    console.error("[v0] Update swimmer error:", error)
    throw error
  }
  redirect("/admin/swimmers")
}

export async function deleteSwimmer(id: number) {
  try {
    await sql`DELETE FROM swimmers WHERE id = ${id}`
    revalidatePath("/admin/swimmers")
    return { success: true }
  } catch (error) {
    console.error("[v0] Delete swimmer error:", error)
    return { success: false }
  }
}

export async function getSwimmerForEdit(id: number) {
  try {
    const result = await sql`SELECT * FROM swimmers WHERE id = ${id}`
    return result[0] || null
  } catch (error) {
    console.error("[v0] Get swimmer for edit error:", error)
    return null
  }
}

// ==================== NEWS ====================

export async function createNews(formData: FormData) {
  try {
    const title = formData.get("title") as string
    const content = formData.get("content") as string
    const category = formData.get("category") as string
    const author = formData.get("author") as string
    const slug = title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "")

    await sql`
      INSERT INTO news (title, slug, content, summary, excerpt, category, author, published, published_date)
      VALUES (${title}, ${slug}, ${content}, ${content.substring(0, 200)}, ${content.substring(0, 200)}, ${category}, ${author}, true, CURRENT_TIMESTAMP)
    `

    revalidatePath("/admin/news")
  } catch (error) {
    console.error("[v0] Create news error:", error)
    throw error
  }
  redirect("/admin/news")
}

export async function updateNews(id: number, formData: FormData) {
  try {
    const title = formData.get("title") as string
    const content = formData.get("content") as string
    const category = formData.get("category") as string
    const author = formData.get("author") as string

    await sql`
      UPDATE news 
      SET title = ${title}, content = ${content}, summary = ${content.substring(0, 200)}, 
          excerpt = ${content.substring(0, 200)}, category = ${category}, author = ${author},
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
    `

    revalidatePath("/admin/news")
  } catch (error) {
    console.error("[v0] Update news error:", error)
    throw error
  }
  redirect("/admin/news")
}

export async function deleteNews(id: number) {
  try {
    await sql`DELETE FROM news WHERE id = ${id}`
    revalidatePath("/admin/news")
    return { success: true }
  } catch (error) {
    console.error("[v0] Delete news error:", error)
    return { success: false }
  }
}

export async function getNewsForEdit(id: number) {
  try {
    const result = await sql`SELECT * FROM news WHERE id = ${id}`
    return result[0] || null
  } catch (error) {
    console.error("[v0] Get news for edit error:", error)
    return null
  }
}

// ==================== COMPETITIONS ====================

export async function createCompetition(formData: FormData) {
  try {
    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const location = formData.get("location") as string
    const category = formData.get("category") as string
    const startDate = formData.get("startDate") as string
    const endDate = formData.get("endDate") as string
    const slug = title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "")

    await sql`
      INSERT INTO competitions (title, slug, description, location, category, start_date, end_date, status)
      VALUES (${title}, ${slug}, ${description}, ${location}, ${category}, ${startDate}, ${endDate}, 'upcoming')
    `

    revalidatePath("/admin/competitions")
  } catch (error) {
    console.error("[v0] Create competition error:", error)
    throw error
  }
  redirect("/admin/competitions")
}

export async function updateCompetition(id: number, formData: FormData) {
  try {
    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const location = formData.get("location") as string
    const category = formData.get("category") as string
    const startDate = formData.get("startDate") as string
    const endDate = formData.get("endDate") as string
    const status = formData.get("status") as string

    await sql`
      UPDATE competitions 
      SET title = ${title}, description = ${description}, location = ${location}, 
          category = ${category}, start_date = ${startDate}, end_date = ${endDate}, status = ${status},
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
    `

    revalidatePath("/admin/competitions")
  } catch (error) {
    console.error("[v0] Update competition error:", error)
    throw error
  }
  redirect("/admin/competitions")
}

export async function deleteCompetition(id: number) {
  try {
    await sql`DELETE FROM competitions WHERE id = ${id}`
    revalidatePath("/admin/competitions")
    return { success: true }
  } catch (error) {
    console.error("[v0] Delete competition error:", error)
    return { success: false }
  }
}

export async function getCompetitionForEdit(id: number) {
  try {
    const result = await sql`SELECT * FROM competitions WHERE id = ${id}`
    return result[0] || null
  } catch (error) {
    console.error("[v0] Get competition for edit error:", error)
    return null
  }
}

// ==================== PRODUCTS ====================

export async function createProduct(formData: FormData) {
  try {
    const name = formData.get("name") as string
    const description = formData.get("description") as string
    const price = formData.get("price") as string
    const category = formData.get("category") as string
    const brand = formData.get("brand") as string
    const stock = formData.get("stock") as string
    const slug = name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "")

    await sql`
      INSERT INTO products (name, slug, description, price, category, brand, stock, stock_quantity, published)
      VALUES (${name}, ${slug}, ${description}, ${Number.parseFloat(price)}, ${category}, ${brand}, ${Number.parseInt(stock)}, ${Number.parseInt(stock)}, true)
    `

    revalidatePath("/admin/products")
  } catch (error) {
    console.error("[v0] Create product error:", error)
    throw error
  }
  redirect("/admin/products")
}

export async function updateProduct(id: number, formData: FormData) {
  try {
    const name = formData.get("name") as string
    const description = formData.get("description") as string
    const price = formData.get("price") as string
    const category = formData.get("category") as string
    const brand = formData.get("brand") as string
    const stock = formData.get("stock") as string

    await sql`
      UPDATE products 
      SET name = ${name}, description = ${description}, price = ${Number.parseFloat(price)}, 
          category = ${category}, brand = ${brand}, stock = ${Number.parseInt(stock)}, stock_quantity = ${Number.parseInt(stock)},
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
    `

    revalidatePath("/admin/products")
  } catch (error) {
    console.error("[v0] Update product error:", error)
    throw error
  }
  redirect("/admin/products")
}

export async function deleteProduct(id: number) {
  try {
    await sql`DELETE FROM products WHERE id = ${id}`
    revalidatePath("/admin/products")
    return { success: true }
  } catch (error) {
    console.error("[v0] Delete product error:", error)
    return { success: false }
  }
}

export async function getProductForEdit(id: number) {
  try {
    const result = await sql`SELECT * FROM products WHERE id = ${id}`
    return result[0] || null
  } catch (error) {
    console.error("[v0] Get product for edit error:", error)
    return null
  }
}
