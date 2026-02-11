"use server"

import { sql } from "@/lib/db"

export async function getProductCategories() {
  try {
    const categories = await sql`
      SELECT * FROM product_categories ORDER BY name
    `
    return categories
  } catch (error) {
    console.error("[v0] Get categories error:", error)
    return []
  }
}

export async function getProducts(categoryId?: number, limit = 20, offset = 0) {
  try {
    let products
    if (categoryId) {
      products = await sql`
        SELECT p.*, c.name as category_name
        FROM products p
        LEFT JOIN product_categories c ON p.category_id = c.id
        WHERE p.published = true AND p.category_id = ${categoryId}
        ORDER BY p.created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
    } else {
      products = await sql`
        SELECT p.*, c.name as category_name
        FROM products p
        LEFT JOIN product_categories c ON p.category_id = c.id
        WHERE p.published = true
        ORDER BY p.created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
    }
    return products
  } catch (error) {
    console.error("[v0] Get products error:", error)
    return []
  }
}

export async function getProductById(id: number) {
  try {
    const product = await sql`
      SELECT p.*, c.name as category_name, c.slug as category_slug
      FROM products p
      LEFT JOIN product_categories c ON p.category_id = c.id
      WHERE p.id = ${id} AND p.published = true
    `

    if (product.length === 0) return null

    // محصولات مشابه
    const relatedProducts = await sql`
      SELECT id, name, slug, price, discount_price, image_url, brand
      FROM products
      WHERE category_id = ${product[0].category_id} AND id != ${id} AND published = true
      ORDER BY created_at DESC
      LIMIT 4
    `

    return { ...product[0], relatedProducts }
  } catch (error) {
    console.error("[v0] Get product by ID error:", error)
    return null
  }
}

export async function getAllProducts(categoryId?: number, limit = 20, offset = 0) {
  return getProducts(categoryId, limit, offset)
}

export async function getRelatedProducts(productId: number, categoryId: number, limit = 4) {
  try {
    const relatedProducts = await sql`
      SELECT id, name, slug, price, discount_price, image_url, brand
      FROM products
      WHERE category_id = ${categoryId} AND id != ${productId} AND published = true
      ORDER BY created_at DESC
      LIMIT ${limit}
    `
    return relatedProducts
  } catch (error) {
    console.error("[v0] Get related products error:", error)
    return []
  }
}

export async function getShopStats() {
  try {
    const stats = await sql`
      SELECT
        COUNT(*) as total_products,
        COUNT(DISTINCT category_id) as total_categories,
        COUNT(DISTINCT brand) as total_brands,
        SUM(CASE WHEN stock > 0 THEN 1 ELSE 0 END) as in_stock
      FROM products
      WHERE published = true
    `
    return stats[0] || { total_products: 0, total_categories: 0, total_brands: 0, in_stock: 0 }
  } catch (error) {
    console.error("[v0] Get shop stats error:", error)
    return { total_products: 0, total_categories: 0, total_brands: 0, in_stock: 0 }
  }
}
