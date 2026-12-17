'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Menu, Phone, X } from 'lucide-react'

const NAV = [
  { href: '#classes', label: 'Classes & Fees' },
  { href: '#teacher', label: 'Vikash Sir' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#faq', label: 'FAQs' },
  { href: '#contact', label: 'Contact' },
]

export function SiteHeader({ phone }: { phone: string }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#top" className="flex items-center gap-2" aria-label="EducationAdda home">
          <Image src="/images/favicon.png" alt="" width={32} height={32} className="size-8 rounded-lg" />
          <span className="font-heading text-xl font-bold tracking-tight">
            Education<span className="text-primary">Adda</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${phone}`}
            className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 sm:flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            Call Now
          </a>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full border border-border md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)} className="block py-3 text-base font-semibold">
                  {item.label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <a
                href={`tel:${phone}`}
                className="flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-bold text-primary-foreground"
              >
                <Phone className="size-4" aria-hidden="true" />
                Call {phone}
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
