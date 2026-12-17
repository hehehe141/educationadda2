import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { desc, sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { enquiries, visits } from '@/lib/db/schema'
import { COURSES, formatRupees } from '@/lib/content'
import { getSettings, setSetting, todayInIndia, type SettingKey } from '@/lib/settings'
import { callTelegram, escapeHtml, telegramConfig, webhookSecret } from '@/lib/telegram'

export const dynamic = 'force-dynamic'

const HELP = `<b>EducationAdda Control Panel</b>

<b>Reports</b>
/stats — total &amp; today visitors
/enquiries — latest 10 enquiries
/settings — current website settings

<b>Fees</b>
/setprice 10 20000 — set Class 10 fee (classes 8–12)

<b>Contact</b>
/setphone 7079280124 — call number
/setwhatsapp 917079280124 — WhatsApp number
/setemail name@gmail.com

<b>Content</b>
/setheadline Your Learning. Your Future.
/setstudents 150 — students count
/setbranches 2 — branches count
/announce text — top banner message
/announce off — hide banner
/admission open | closed

<b>Alerts</b>
/alerts on | off — join-tap alerts`

function reply(chatId: string, text: string) {
  return callTelegram('sendMessage', {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
  })
}

async function statsMessage() {
  const today = todayInIndia()
  const [totals] = await db
    .select({
      unique: sql<number>`count(distinct ${visits.visitorId})::int`,
      visits: sql<number>`count(*)::int`,
      today: sql<number>`count(*) filter (where ${visits.visitDate} = ${today})::int`,
    })
    .from(visits)

  const lastWeek = await db
    .select({
      day: visits.visitDate,
      count: sql<number>`count(*)::int`,
    })
    .from(visits)
    .where(sql`${visits.visitDate} > (${today}::date - 7)`)
    .groupBy(visits.visitDate)
    .orderBy(desc(visits.visitDate))

  const [enq] = await db.select({ count: sql<number>`count(*)::int` }).from(enquiries)

  const week = lastWeek.length
    ? lastWeek.map((r) => `${r.day}: <b>${r.count}</b>`).join('\n')
    : 'No visits yet'

  return `<b>Website Visitors</b>

Today visitors: <b>${totals?.today ?? 0}</b>
Total visitors: <b>${totals?.unique ?? 0}</b>
Total visits (daily unique): <b>${totals?.visits ?? 0}</b>
Total enquiries: <b>${enq?.count ?? 0}</b>

<b>Last 7 days</b>
${week}`
}

async function enquiriesMessage() {
  const rows = await db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(10)
  if (!rows.length) return 'No enquiries yet.'
  return (
    '<b>Latest enquiries</b>\n\n' +
    rows
      .map((r) => {
        const when = r.createdAt.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        return `<b>${escapeHtml(r.name)}</b> — Class ${escapeHtml(r.studentClass)}\n${escapeHtml(r.phone)}\n${r.message ? escapeHtml(r.message) + '\n' : ''}<i>${when}</i>`
      })
      .join('\n\n')
  )
}

async function settingsMessage() {
  const s = await getSettings()
  const fees = COURSES.map(
    (c) => `Class ${c.label}: ₹${formatRupees(s[`price_${c.key}` as SettingKey])}`,
  ).join('\n')
  return `<b>Current settings</b>

Headline: ${escapeHtml(s.headline)}
Banner: ${s.announcement ? escapeHtml(s.announcement) : '<i>off</i>'}
Admission: <b>${s.admission}</b>
Students: ${escapeHtml(s.students)}+ · Branches: ${escapeHtml(s.branches)}+

Phone: ${escapeHtml(s.phone)}
WhatsApp: ${escapeHtml(s.whatsapp)}
Email: ${escapeHtml(s.email)}
Join alerts: ${s.alerts}

<b>Fees / year</b>
${fees}`
}

async function update(key: SettingKey, value: string, label: string) {
  await setSetting(key, value)
  revalidatePath('/')
  return `Updated ${label}.`
}

async function handleCommand(text: string): Promise<string> {
  const trimmed = text.trim()
  const [rawCmd, ...rest] = trimmed.split(/\s+/)
  const cmd = rawCmd.toLowerCase().split('@')[0]
  const arg = trimmed.slice(rawCmd.length).trim()

  switch (cmd) {
    case '/start':
    case '/help':
      return HELP
    case '/stats':
      return statsMessage()
    case '/enquiries':
      return enquiriesMessage()
    case '/settings':
      return settingsMessage()
    case '/setprice': {
      const [cls, amount] = rest
      const course = COURSES.find((c) => c.key === cls?.replace(/\D/g, ''))
      const value = amount?.replace(/[,₹\s]/g, '')
      if (!course || !value || !/^\d{1,7}$/.test(value)) {
        return 'Usage: /setprice 10 20000  (class 8–12, amount in rupees)'
      }
      return update(`price_${course.key}` as SettingKey, value, `Class ${course.label} fee to ₹${formatRupees(value)}`)
    }
    case '/setphone':
    case '/setwhatsapp': {
      const digits = arg.replace(/\D/g, '')
      if (digits.length < 10 || digits.length > 13) return `Usage: ${cmd} 7079280124`
      return cmd === '/setphone'
        ? update('phone', digits, `phone to ${digits}`)
        : update('whatsapp', digits.length === 10 ? `91${digits}` : digits, `WhatsApp to ${digits}`)
    }
    case '/setemail':
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(arg) || arg.length > 120) return 'Usage: /setemail name@gmail.com'
      return update('email', arg, `email to ${escapeHtml(arg)}`)
    case '/setheadline':
      if (!arg || arg.length > 80) return 'Usage: /setheadline Your text (max 80 characters)'
      return update('headline', arg, 'headline')
    case '/setstudents':
    case '/setbranches': {
      if (!/^\d{1,6}$/.test(arg)) return `Usage: ${cmd} 150`
      return update(cmd === '/setstudents' ? 'students' : 'branches', arg, cmd === '/setstudents' ? 'students count' : 'branches count')
    }
    case '/announce':
      if (!arg) return 'Usage: /announce Your message  or  /announce off'
      if (arg.toLowerCase() === 'off') return update('announcement', '', 'banner (hidden)')
      if (arg.length > 160) return 'Banner text must be 160 characters or less.'
      return update('announcement', arg, 'banner')
    case '/admission': {
      const v = arg.toLowerCase()
      if (v !== 'open' && v !== 'closed') return 'Usage: /admission open  or  /admission closed'
      return update('admission', v, `admission status to ${v}`)
    }
    case '/alerts': {
      const v = arg.toLowerCase()
      if (v !== 'on' && v !== 'off') return 'Usage: /alerts on  or  /alerts off'
      return update('alerts', v, `join alerts to ${v}`)
    }
    default:
      return 'Unknown command. Send /help to see all commands.'
  }
}

export async function POST(request: Request) {
  const config = telegramConfig()
  if (!config) return NextResponse.json({ ok: false }, { status: 503 })

  const secret = request.headers.get('x-telegram-bot-api-secret-token')
  if (secret !== webhookSecret(config.token)) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  const update = (await request.json().catch(() => null)) as {
    message?: { chat?: { id?: number }; text?: string }
  } | null

  const chatId = update?.message?.chat?.id
  const text = update?.message?.text
  if (!chatId || typeof text !== 'string') return NextResponse.json({ ok: true })

  if (String(chatId) !== config.chatId) {
    await reply(String(chatId), 'This bot is private.')
    return NextResponse.json({ ok: true })
  }

  try {
    const message = await handleCommand(text)
    await reply(config.chatId, message)
  } catch (error) {
    console.error('Telegram command failed', error)
    await reply(config.chatId, 'Something went wrong. Please try again.')
  }

  return NextResponse.json({ ok: true })
}
