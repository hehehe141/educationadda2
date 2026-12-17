import type { SiteSettings } from '@/lib/settings'
import { SITE } from '@/lib/content'

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-28 pt-12 md:flex-row md:items-end md:justify-between md:pb-12">
        <div className="flex flex-col gap-3">
          <p className="font-heading text-3xl font-extrabold">
            Education<span className="text-accent">Adda</span>
          </p>
          <p className="max-w-sm text-sm leading-relaxed opacity-70">
            Quality offline coaching for Classes 8th–12th · CBSE & Bihar Board · English medium.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm md:text-right">
          <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="opacity-80 hover:opacity-100">
            {SITE.addressLines.join(', ')}
          </a>
          <a href={`tel:${settings.phone}`} className="opacity-80 hover:opacity-100">{settings.phone}</a>
          <p className="opacity-50">{`© ${new Date().getFullYear()} EducationAdda`}</p>
  <p className="opacity-50">Designed and Developed by Naitik Tiwari</p>
        </div>
      </div>
    </footer>
  )
}
