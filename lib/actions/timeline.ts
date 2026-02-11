"use server"

import { sql } from "@/lib/db"

export async function getTimelineEvents(year?: number) {
  try {
    let events
    if (year) {
      events = await sql`
        SELECT te.*, c.title as competition_title
        FROM timeline_events te
        LEFT JOIN competitions c ON te.related_competition_id = c.id
        WHERE EXTRACT(YEAR FROM te.event_date) = ${year}
        ORDER BY te.event_date DESC
      `
    } else {
      events = await sql`
        SELECT te.*, c.title as competition_title
        FROM timeline_events te
        LEFT JOIN competitions c ON te.related_competition_id = c.id
        ORDER BY te.event_date DESC
      `
    }

    return events || []
  } catch (error) {
    console.error("[v0] Get timeline events error:", error)
    return []
  }
}

export async function getTimelineEvent(id: number) {
  try {
    const event = await sql`
      SELECT te.*, c.title as competition_title, c.location as competition_location
      FROM timeline_events te
      LEFT JOIN competitions c ON te.related_competition_id = c.id
      WHERE te.id = ${id}
    `

    if (event.length === 0) return null

    return event[0]
  } catch (error) {
    console.error("[v0] Get timeline event error:", error)
    return null
  }
}

export async function getTimelineStats() {
  try {
    const stats = await sql`
      SELECT
        COUNT(*) as total_events,
        COUNT(CASE WHEN status = 'upcoming' THEN 1 END) as upcoming_events,
        COUNT(CASE WHEN status = 'ongoing' THEN 1 END) as ongoing_events,
        COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_events,
        COUNT(DISTINCT event_type) as event_types
      FROM timeline_events
    `
    return {
      totalEvents: Number(stats[0]?.total_events) || 0,
      upcomingEvents: Number(stats[0]?.upcoming_events) || 0,
      ongoingEvents: Number(stats[0]?.ongoing_events) || 0,
      completedEvents: Number(stats[0]?.completed_events) || 0,
      eventTypes: Number(stats[0]?.event_types) || 0,
    }
  } catch (error) {
    console.error("[v0] Get timeline stats error:", error)
    return { totalEvents: 0, upcomingEvents: 0, ongoingEvents: 0, completedEvents: 0, eventTypes: 0 }
  }
}
