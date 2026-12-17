import Image from 'next/image'
import { ArrowDown, MapPin } from 'lucide-react'
import type { SiteSettings } from '@/lib/settings'
import { SITE } from '@/lib/content'

function splitHeadline(headline: string) {
  const words = headline.trim().split(/\s+/)
  if (words.length < 2) return { lead: '', mark: headline }
  const last = words.pop() as string
  return { lead: words.join(' '), mark: last }
}

export function Hero({ settings }: { settings: SiteSettings }) {
  const { lead, mark } = splitHeadline(settings.headline)
  const admissionOpen = settings.admission === 'open'

  return (
    <section id="top" className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-10 md:grid-cols-2 md:items-center md:gap-12 md:pb-20 md:pt-16">
        <div className="flex flex-col gap-6">
          <p className="rise inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <span className={`size-2 rounded-full ${admissionOpen ? 'bg-whatsapp' : 'bg-destructive'}`} aria-hidden="true" />
            {admissionOpen ? 'Admissions open' : 'Admissions closed'} · Classes 8th–12th
          </p>

          <h1 className="rise font-heading text-5xl font-extrabold leading-none tracking-tight text-balance sm:text-6xl lg:text-7xl" style={{ animationDelay: '80ms' }}>
            {lead ? <>{lead} </> : null}
            <span className="highlight">{mark}</span>
          </h1>

          <p className="rise max-w-lg text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg" style={{ animationDelay: '160ms' }}>
            EducationAdda is a learning destination for students from Class 8th to 12th. Through offline classes, smart
            classrooms and a dedicated library, we help every student understand concepts and move confidently towards
            their academic goals.
          </p>

          <div className="rise flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
            <a
              href="#classes"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Pick your class
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href={SITE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3.5 text-sm font-bold transition-colors hover:border-primary"
            >
              <MapPin className="size-4 text-primary" aria-hidden="true" />
              Sujawapur, Muzaffarpur
            </a>
          </div>

          <dl className="rise mt-2 grid grid-cols-3 gap-3 border-t border-border pt-6" style={{ animationDelay: '320ms' }}>
            <div className="flex flex-col gap-1">
              <dt className="text-xs font-semibold text-muted-foreground">Students</dt>
              <dd className="font-heading text-3xl font-bold">{settings.students}+</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs font-semibold text-muted-foreground">Branches</dt>
              <dd className="font-heading text-3xl font-bold">{settings.branches}+</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs font-semibold text-muted-foreground">Teaching</dt>
              <dd className="font-heading text-3xl font-bold">10 yrs</dd>
            </div>
          </dl>
        </div>

        <div className="rise relative" style={{ animationDelay: '200ms' }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-4 border-card shadow-xl sm:aspect-[5/4] md:aspect-[4/5]">
            <Image
              src="/images/hero.jpg"
              alt="Students studying in an EducationAdda classroom"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-lg sm:left-auto sm:right-6 sm:w-72">
            <div className="flex flex-col">
              <span className="text-xs font-semibold opacity-80">Boards</span>
              <span className="font-heading text-lg font-bold">CBSE & Bihar Board</span>
            </div>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">English</span>
          </div>
        </div>
      </div>
    </section>
  )
}
