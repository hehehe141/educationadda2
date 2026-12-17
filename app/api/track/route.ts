import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { visits } from '@/lib/db/schema'
import { COURSES } from '@/lib/content'
import { getSettings, todayInIndia } from '@/lib/settings'
import { escapeHtml, notifyOwner } from '@/lib/telegram'

const VISITOR_ID = /^[a-zA-Z0-9-]{8,64}$/
const recentJoinAlerts = new Map<string, number>()
const JOIN_ALERT_WINDOW_MS = 30 * 60 * 1000

export async function POST(request: Request) {
  let body: unknown
  try {
    body = JSON.parse(await request.text())
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const { vid, event, cls } = (body ?? {}) as Record<string, unknown>
  if (typeof vid !== 'string' || !VISITOR_ID.test(vid)) {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  try {
    if (event === 'join') {
      const course = COURSES.find((c) => c.key === cls)
      if (!course) return NextResponse.json({ ok: false }, { status: 400 })

      const dedupeKey = `${vid}:${course.key}`
      const last = recentJoinAlerts.get(dedupeKey) ?? 0
      if (Date.now() - last > JOIN_ALERT_WINDOW_MS) {
        recentJoinAlerts.set(dedupeKey, Date.now())
        if (recentJoinAlerts.size > 2000) recentJoinAlerts.clear()
        const settings = await getSettings()
        if (settings.alerts === 'on') {
          await notifyOwner(
            `<b>New join tap</b>\nA visitor tapped <b>Reserve my seat</b> for <b>Class ${escapeHtml(course.label)}</b> and was sent to WhatsApp.`,
          )
        }
      }
      return NextResponse.json({ ok: true })
    }

    await db
      .insert(visits)
      .values({ visitorId: vid, visitDate: todayInIndia() })
      .onConflictDoNothing()
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Track failed', error)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
