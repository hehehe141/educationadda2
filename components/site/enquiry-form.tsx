'use client'

import { useActionState } from 'react'
import { Send } from 'lucide-react'
import { submitEnquiry, type EnquiryState } from '@/app/actions/enquiry'
import { COURSES } from '@/lib/content'

const initial: EnquiryState = { status: 'idle' }
const field =
  'w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20'

export function EnquiryForm() {
  const [state, action, pending] = useActionState(submitEnquiry, initial)

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col items-start justify-center gap-3 rounded-3xl border border-border bg-card p-8">
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">Enquiry sent</span>
        <p className="font-heading text-2xl font-bold">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 md:p-8">
      <h3 className="font-heading text-2xl font-bold">Admission enquiry</h3>

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-bold">Student name</label>
        <input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" placeholder="Your full name" className={field} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm font-bold">Phone</label>
          <input id="phone" name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="10-digit number" pattern="[0-9+\-\s]{10,15}" className={field} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="studentClass" className="text-sm font-bold">Class</label>
          <select id="studentClass" name="studentClass" required defaultValue="" className={field}>
            <option value="" disabled>Select class</option>
            {COURSES.map((c) => (
              <option key={c.key} value={c.key}>Class {c.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-bold">Message <span className="font-normal text-muted-foreground">(optional)</span></label>
        <textarea id="message" name="message" rows={4} maxLength={600} placeholder="Board, subjects or any question..." className={field} />
      </div>

      {state.status === 'error' ? (
        <p role="alert" className="text-sm font-semibold text-destructive">{state.message}</p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-bold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        <Send className="size-4" aria-hidden="true" />
        {pending ? 'Sending...' : 'Send enquiry'}
      </button>
    </form>
  )
}
