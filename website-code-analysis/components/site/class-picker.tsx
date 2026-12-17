'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Check } from 'lucide-react'
import { COURSES, formatRupees, joinMessage, whatsappLink, type Course } from '@/lib/content'
import type { SiteSettings } from '@/lib/settings'
import { WhatsAppIcon } from './whatsapp-icon'
import { getVisitorId } from './visit-tracker'

function trackJoin(course: Course) {
  try {
    const payload = JSON.stringify({ vid: getVisitorId(), event: 'join', cls: course.key })
    navigator.sendBeacon?.('/api/track', new Blob([payload], { type: 'application/json' }))
  } catch {}
}

export function ClassPicker({ settings }: { settings: SiteSettings }) {
  const [selected, setSelected] = useState<Course['key']>('10')
  const course = COURSES.find((c) => c.key === selected) ?? COURSES[0]
  const price = settings[`price_${course.key}` as keyof SiteSettings]
  const admissionOpen = settings.admission === 'open'
  const href = whatsappLink(settings.whatsapp, joinMessage(course, admissionOpen))

  return (
    <section id="classes" aria-labelledby="classes-title" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:py-24">
        <div className="flex flex-col gap-3 md:max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">Classes & fees</p>
          <h2 id="classes-title" className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            Choose your class. Shape your future.
          </h2>
          <p className="leading-relaxed opacity-80 text-pretty">
            Tap your class to see what you&apos;ll learn and the yearly fee. CBSE & Bihar Board, English medium.
          </p>
        </div>

        <div role="radiogroup" aria-label="Select class" className="grid grid-cols-5 gap-2 rounded-2xl bg-primary-foreground/10 p-1.5">
          {COURSES.map((c) => {
            const active = c.key === selected
            return (
              <button
                key={c.key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelected(c.key)}
                className={`flex flex-col items-center rounded-xl py-3 transition-colors ${
                  active ? 'bg-accent text-accent-foreground shadow' : 'hover:bg-primary-foreground/10'
                }`}
              >
                <span className="text-[11px] font-semibold uppercase tracking-wide opacity-70">Class</span>
                <span className="font-heading text-xl font-extrabold sm:text-2xl md:text-3xl">{c.label}</span>
              </button>
            )
          })}
        </div>

        <article
          key={course.key}
          aria-live="polite"
          className="rise grid overflow-hidden rounded-3xl bg-card text-card-foreground md:grid-cols-5"
        >
          <div className="relative aspect-[16/10] md:col-span-2 md:aspect-auto">
            <Image src={course.image} alt={`Class ${course.label} students in class`} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            <span className="absolute left-4 top-4 rounded-full bg-background px-3 py-1 text-xs font-bold">{course.focus}</span>
          </div>

          <div className="flex flex-col gap-6 p-6 md:col-span-3 md:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold text-muted-foreground">Class {course.label}</p>
                <h3 className="font-heading text-3xl font-extrabold tracking-tight">{course.title}</h3>
              </div>
              <p className="flex items-baseline gap-1">
                <span className="font-heading text-4xl font-extrabold text-primary">₹{formatRupees(price)}</span>
                <span className="text-sm font-semibold text-muted-foreground">/ year</span>
              </p>
            </div>

            <p className="leading-relaxed text-muted-foreground text-pretty">{course.description}</p>

            <ul className="grid gap-3 sm:grid-cols-2">
              {course.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm font-semibold leading-relaxed">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackJoin(course)}
              className="mt-auto inline-flex items-center justify-center gap-3 rounded-full bg-whatsapp px-6 py-4 text-base font-extrabold text-foreground transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="size-5" />
              {admissionOpen ? `Reserve my seat in Class ${course.label}` : `Join Class ${course.label} waitlist`}
            </a>
            <p className="-mt-3 text-center text-xs text-muted-foreground">
              Opens WhatsApp with your class pre-filled — just hit send.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}
