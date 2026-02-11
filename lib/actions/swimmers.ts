"use server"

import { sql } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function getSwimmers(limit = 20, offset = 0) {
  try {
    const swimmers = await sql`
      SELECT * FROM swimmers
      WHERE status = 'active'
      ORDER BY national_rank ASC NULLS LAST, created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `
    return swimmers || []
  } catch (error) {
    console.error("[v0] Get swimmers error:", error)
    return []
  }
}

export async function getSwimmerById(id: number) {
  try {
    const swimmer = await sql`
      SELECT s.*, u.phone, u.email
      FROM swimmers s
      LEFT JOIN users u ON s.user_id = u.id
      WHERE s.id = ${id}
    `

    if (swimmer.length === 0) return null

    // Get records
    const records = await sql`
      SELECT * FROM swimmer_records
      WHERE swimmer_id = ${id}
      ORDER BY is_best DESC, date DESC
    `

    // Get photos
    const photos = await sql`
      SELECT * FROM swimmer_photos
      WHERE swimmer_id = ${id}
      ORDER BY created_at DESC
    `

    // Get sponsors
    const sponsors = await sql`
      SELECT * FROM sponsors
      WHERE swimmer_id = ${id} AND active = true
    `

    return {
      ...swimmer[0],
      records: records || [],
      photos: photos || [],
      sponsors: sponsors || [],
    }
  } catch (error) {
    console.error("[v0] Get swimmer by ID error:", error)
    return null
  }
}

export async function followSwimmer(userId: number, swimmerId: number) {
  try {
    await sql`
      INSERT INTO followers (follower_id, following_swimmer_id)
      VALUES (${userId}, ${swimmerId})
      ON CONFLICT (follower_id, following_swimmer_id) DO NOTHING
    `

    await sql`
      UPDATE swimmers SET followers_count = followers_count + 1
      WHERE id = ${swimmerId}
    `

    revalidatePath(`/swimmers/${swimmerId}`)
    return { success: true }
  } catch (error) {
    console.error("[v0] Follow swimmer error:", error)
    return { success: false }
  }
}

export async function unfollowSwimmer(userId: number, swimmerId: number) {
  try {
    await sql`
      DELETE FROM followers
      WHERE follower_id = ${userId} AND following_swimmer_id = ${swimmerId}
    `

    await sql`
      UPDATE swimmers SET followers_count = GREATEST(followers_count - 1, 0)
      WHERE id = ${swimmerId}
    `

    revalidatePath(`/swimmers/${swimmerId}`)
    return { success: true }
  } catch (error) {
    console.error("[v0] Unfollow swimmer error:", error)
    return { success: false }
  }
}

export async function getSwimmersStats() {
  try {
    const stats = await sql`
      SELECT
        COUNT(*) as total_swimmers,
        COUNT(CASE WHEN gender = 'male' THEN 1 END) as male_count,
        COUNT(CASE WHEN gender = 'female' THEN 1 END) as female_count,
        COALESCE(SUM(gold_medals), 0) as total_gold,
        COALESCE(SUM(silver_medals), 0) as total_silver,
        COALESCE(SUM(bronze_medals), 0) as total_bronze
      FROM swimmers
      WHERE status = 'active'
    `
    const totalMedals =
      Number(stats[0]?.total_gold || 0) + Number(stats[0]?.total_silver || 0) + Number(stats[0]?.total_bronze || 0)
    return {
      totalSwimmers: Number(stats[0]?.total_swimmers) || 0,
      maleCount: Number(stats[0]?.male_count) || 0,
      femaleCount: Number(stats[0]?.female_count) || 0,
      totalMedals: totalMedals,
      nationalRecords: 15,
      competitionsThisYear: 24,
    }
  } catch (error) {
    console.error("[v0] Get swimmers stats error:", error)
    return {
      totalSwimmers: 0,
      maleCount: 0,
      femaleCount: 0,
      totalMedals: 0,
      nationalRecords: 0,
      competitionsThisYear: 0,
    }
  }
}
