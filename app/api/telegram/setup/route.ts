import { NextResponse } from 'next/server'
import { callTelegram, telegramConfig, webhookSecret } from '@/lib/telegram'

export const dynamic = 'force-dynamic'

const COMMANDS = [
  { command: 'stats', description: 'Total & today visitors' },
  { command: 'enquiries', description: 'Latest enquiries' },
  { command: 'settings', description: 'Current website settings' },
  { command: 'setprice', description: 'Set fee: /setprice 10 20000' },
  { command: 'announce', description: 'Top banner text or off' },
  { command: 'admission', description: 'open or closed' },
  { command: 'help', description: 'All commands' },
]

export async function GET(request: Request) {
  const config = telegramConfig()
  if (!config) {
    return NextResponse.json({ ok: false, error: 'Telegram is not configured' }, { status: 503 })
  }

  const host = request.headers.get('x-forwarded-host') ?? new URL(request.url).host
  if (!host || host.startsWith('localhost') || host.startsWith('127.')) {
    return NextResponse.json({ ok: false, error: 'Open this on your published https domain' }, { status: 400 })
  }

  const url = `https://${host}/api/telegram`
  const result = await callTelegram('setWebhook', {
    url,
    secret_token: webhookSecret(config.token),
    allowed_updates: ['message'],
    drop_pending_updates: true,
  })
  await callTelegram('setMyCommands', { commands: COMMANDS })

  return NextResponse.json({ ok: Boolean(result?.ok), webhook: url, telegram: result?.description })
}
