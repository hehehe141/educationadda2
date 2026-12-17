'use server'

import { db } from '@/lib/db'
import { enquiries } from '@/lib/db/schema'
import { COURSES } from '@/lib/content'
import { escapeHtml, notifyOwner } from '@/lib/telegram'

export type EnquiryState = { status: 'idle' | 'success' | 'error'; message?: string }

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const name = String(formData.get('name') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const studentClass = String(formData.get('studentClass') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (name.length < 2 || name.length > 80) return { status: 'error', message: 'Please enter your full name.' }
  const digits = phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) return { status: 'error', message: 'Please enter a valid phone number.' }
  const course = COURSES.find((c) => c.key === studentClass)
  if (!course) return { status: 'error', message: 'Please choose a class.' }
  if (message.length > 600) return { status: 'error', message: 'Message is too long (max 600 characters).' }

  try {
    await db.insert(enquiries).values({ name, phone: digits, studentClass: course.label, message: message || null })
  } catch (error) {
    console.error('Enquiry insert failed', error)
    return { status: 'error', message: 'Could not send right now. Please call or WhatsApp us.' }
  }

  await notifyOwner(
    `<b>New admission enquiry</b>\n\nName: <b>${escapeHtml(name)}</b>\nPhone: ${escapeHtml(digits)}\nClass: <b>${escapeHtml(course.label)}</b>${message ? `\nMessage: ${escapeHtml(message)}` : ''}`,
  )

  return { status: 'success', message: 'Thank you! Vikash Sir will contact you shortly.' }
}
