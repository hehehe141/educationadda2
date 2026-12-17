import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'
import type { SiteSettings } from '@/lib/settings'
import { SITE } from '@/lib/content'
import { EnquiryForm } from './enquiry-form'

export function Contact({ settings }: { settings: SiteSettings }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        <div className="flex flex-col gap-6">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Get in touch</p>
          <h2 id="contact-title" className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            {"Have questions? Let's connect."}
          </h2>

          <a
            href={SITE.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-4 rounded-3xl bg-primary p-6 text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <span className="flex flex-1 flex-col gap-1">
              <span className="text-xs font-bold uppercase tracking-wider opacity-80">Visit our institute</span>
              <address className="font-heading text-lg font-bold not-italic leading-snug">
                {SITE.addressLines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
              <span className="mt-2 text-sm font-semibold text-accent">Open in Google Maps</span>
            </span>
            <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>

          <div className="grid gap-3 sm:grid-cols-2">
            <a href={`tel:${settings.phone}`} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary">
              <Phone className="size-5 text-primary" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="text-xs font-semibold text-muted-foreground">Call / WhatsApp</span>
                <span className="font-bold">{settings.phone}</span>
              </span>
            </a>
            <a href={`mailto:${settings.email}`} className="flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary">
              <Mail className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="flex min-w-0 flex-col">
                <span className="text-xs font-semibold text-muted-foreground">Email us</span>
                <span className="truncate font-bold">{settings.email}</span>
              </span>
            </a>
          </div>
        </div>

        <EnquiryForm />
      </div>
    </section>
  )
}
