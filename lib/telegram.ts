import 'server-only'
import { createHash } from 'node:crypto'

export function telegramConfig() {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) return null
  return { token, chatId }
}

export function webhookSecret(token: string) {
  return createHash('sha256').update(`educationadda:${token}`).digest('hex').slice(0, 48)
}

export function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export async function callTelegram(method: string, body: Record<string, unknown>) {
  const config = telegramConfig()
  if (!config) return null
  const res = await fetch(`https://api.telegram.org/bot${config.token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  })
  return res.json().catch(() => null)
}

export async function notifyOwner(html: string) {
  const config = telegramConfig()
  if (!config) return
  try {
    await callTelegram('sendMessage', {
      chat_id: config.chatId,
      text: html,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    })
  } catch (error) {
    console.error('Telegram notify failed', error)
  }
}
