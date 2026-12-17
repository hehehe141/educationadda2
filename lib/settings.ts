import 'server-only'
import { sql } from 'drizzle-orm'
import { db } from './db'
import { siteSettings } from './db/schema'

export const CLASS_KEYS = ['8', '9', '10', '11', '12'] as const
export type ClassKey = (typeof CLASS_KEYS)[number]

export const DEFAULT_SETTINGS = {
  phone: '7079280124',
  whatsapp: '917079280124',
  email: 'educationadda@gmail.com',
  headline: 'Your Learning. Your Future.',
  announcement: 'Admissions open for the new session — limited seats per batch.',
  admission: 'open',
  students: '150',
  branches: '2',
  alerts: 'on',
  price_8: '10000',
  price_9: '15000',
  price_10: '20000',
  price_11: '25000',
  price_12: '30000',
}

export type SettingKey = keyof typeof DEFAULT_SETTINGS
export type SiteSettings = Record<SettingKey, string>

export function isSettingKey(key: string): key is SettingKey {
  return Object.prototype.hasOwnProperty.call(DEFAULT_SETTINGS, key)
}

export async function getSettings(): Promise<SiteSettings> {
  const settings: SiteSettings = { ...DEFAULT_SETTINGS }
  try {
    const rows = await db.select().from(siteSettings)
    for (const row of rows) {
      if (isSettingKey(row.key)) settings[row.key] = row.value
    }
  } catch (error) {
    console.error('Failed to load site settings', error)
  }
  return settings
}

export async function setSetting(key: SettingKey, value: string) {
  await db
    .insert(siteSettings)
    .values({ key, value })
    .onConflictDoUpdate({
      target: siteSettings.key,
      set: { value, updatedAt: sql`now()` },
    })
}

export function todayInIndia() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}
