"use server"

import { sql } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function getAllNews(limit = 10, offset = 0) {
  try {
    const news = await sql`
      SELECT id, title, slug, summary, image_url, author, category, views, likes, published_at
      FROM news
      WHERE published = true
      ORDER BY published_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `
    return news
  } catch (error) {
    console.error("[v0] Get all news error:", error)
    return []
  }
}

export async function getNews(limit = 10, offset = 0) {
  try {
    const news = await sql`
      SELECT id, title, slug, summary, image_url, author, category, views, likes, published_at
      FROM news
      WHERE published = true
      ORDER BY published_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `
    return news
  } catch (error) {
    console.error("[v0] Get news error:", error)
    return []
  }
}

export async function getNewsById(id: number) {
  try {
    const news = await sql`
      SELECT * FROM news WHERE id = ${id} AND published = true
    `

    if (news.length === 0) return null

    // افزایش تعداد بازدید
    await sql`
      UPDATE news SET views = views + 1 WHERE id = ${id}
    `

    return news[0]
  } catch (error) {
    console.error("[v0] Get news by ID error:", error)
    return null
  }
}

export async function getNewsBySlug(slug: string) {
  try {
    const news = await sql`
      SELECT * FROM news WHERE slug = ${slug} AND published = true
    `

    if (news.length === 0) return null

    // افزایش تعداد بازدید
    await sql`
      UPDATE news SET views = views + 1 WHERE slug = ${slug}
    `

    // دریافت اخبار مرتبط
    const relatedNews = await sql`
      SELECT id, title, slug, summary, image_url, category, published_at
      FROM news
      WHERE category = ${news[0].category} AND slug != ${slug} AND published = true
      ORDER BY published_at DESC
      LIMIT 3
    `

    return { ...news[0], relatedNews }
  } catch (error) {
    console.error("[v0] Get news by slug error:", error)
    return null
  }
}

export async function getRelatedNews(newsId: number, category: string, limit = 3) {
  try {
    const relatedNews = await sql`
      SELECT id, title, slug, summary, image_url, category, published_at
      FROM news
      WHERE category = ${category} AND id != ${newsId} AND published = true
      ORDER BY published_at DESC
      LIMIT ${limit}
    `
    return relatedNews
  } catch (error) {
    console.error("[v0] Get related news error:", error)
    return []
  }
}

export async function getNewsStats() {
  try {
    const stats = await sql`
      SELECT
        COUNT(*) as total_news,
        SUM(views) as total_views,
        SUM(likes) as total_likes,
        COUNT(DISTINCT category) as categories_count
      FROM news
      WHERE published = true
    `
    return stats[0] || { total_news: 0, total_views: 0, total_likes: 0, categories_count: 0 }
  } catch (error) {
    console.error("[v0] Get news stats error:", error)
    return { total_news: 0, total_views: 0, total_likes: 0, categories_count: 0 }
  }
}

export async function likeNews(newsId: number) {
  try {
    await sql`
      UPDATE news SET likes = likes + 1 WHERE id = ${newsId}
    `
    revalidatePath(`/news`)
    return { success: true }
  } catch (error) {
    console.error("[v0] Like news error:", error)
    return { success: false }
  }
}
