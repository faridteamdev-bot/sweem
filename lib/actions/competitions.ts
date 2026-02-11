"use server"

import { sql } from "@/lib/db"

export async function getCompetitions(status?: string) {
  try {
    let competitions
    if (status) {
      competitions = await sql`
        SELECT * FROM competitions
        WHERE status = ${status}
        ORDER BY start_date DESC
      `
    } else {
      competitions = await sql`
        SELECT * FROM competitions
        ORDER BY start_date DESC
      `
    }
    return competitions
  } catch (error) {
    console.error("[v0] Get competitions error:", error)
    return []
  }
}

export async function getCompetitionById(id: number) {
  try {
    const competition = await sql`
      SELECT * FROM competitions WHERE id = ${id}
    `

    if (competition.length === 0) return null

    // دریافت نتایج
    const results = await sql`
      SELECT cr.*, s.name as swimmer_name, s.avatar_url as swimmer_avatar
      FROM competition_results cr
      LEFT JOIN swimmers s ON cr.swimmer_id = s.id
      WHERE cr.competition_id = ${id}
      ORDER BY cr.event_type, cr.rank
    `

    // تعداد شرکت‌کنندگان
    const registrations = await sql`
      SELECT COUNT(*) as count FROM competition_registrations
      WHERE competition_id = ${id}
    `

    return {
      ...competition[0],
      results,
      participants_count: registrations[0]?.count || 0,
    }
  } catch (error) {
    console.error("[v0] Get competition by ID error:", error)
    return null
  }
}

export async function getCompetitionResults(competitionId: number) {
  try {
    const results = await sql`
      SELECT cr.*, s.name as swimmer_name, s.avatar_url as swimmer_avatar
      FROM competition_results cr
      LEFT JOIN swimmers s ON cr.swimmer_id = s.id
      WHERE cr.competition_id = ${competitionId}
      ORDER BY cr.event_type, cr.rank
    `
    return results
  } catch (error) {
    console.error("[v0] Get competition results error:", error)
    return []
  }
}

export async function getCompetitionsStats() {
  try {
    const stats = await sql`
      SELECT
        COUNT(*) as total_competitions,
        COUNT(CASE WHEN status = 'upcoming' THEN 1 END) as upcoming,
        COUNT(CASE WHEN status = 'ongoing' THEN 1 END) as ongoing,
        COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed
      FROM competitions
    `

    const participantsStats = await sql`
      SELECT SUM(participants) as total_participants
      FROM competitions
      WHERE status = 'completed'
    `

    return {
      ...(stats[0] || { total_competitions: 0, upcoming: 0, ongoing: 0, completed: 0 }),
      total_participants: participantsStats[0]?.total_participants || 0,
    }
  } catch (error) {
    console.error("[v0] Get competitions stats error:", error)
    return { total_competitions: 0, upcoming: 0, ongoing: 0, completed: 0, total_participants: 0 }
  }
}
