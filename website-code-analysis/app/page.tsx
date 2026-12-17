import { getSettings } from '@/lib/settings'
import { AnnouncementBar } from '@/components/site/announcement-bar'
import { SiteHeader } from '@/components/site/site-header'
import { Hero } from '@/components/site/hero'
import { ClassPicker } from '@/components/site/class-picker'
import { Teacher } from '@/components/site/teacher'
import { Facilities } from '@/components/site/facilities'
import { Testimonials } from '@/components/site/testimonials'
import { Gallery } from '@/components/site/gallery'
import { Faq } from '@/components/site/faq'
import { Contact } from '@/components/site/contact'
import { SiteFooter } from '@/components/site/site-footer'
import { WhatsAppFloat } from '@/components/site/whatsapp-float'
import { VisitTracker } from '@/components/site/visit-tracker'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const settings = await getSettings()

  return (
    <>
      {settings.announcement ? <AnnouncementBar text={settings.announcement} /> : null}
      <SiteHeader phone={settings.phone} />
      <main>
        <Hero settings={settings} />
        <ClassPicker settings={settings} />
        <Teacher />
        <Facilities />
        <Testimonials />
        <Gallery />
        <Faq />
        <Contact settings={settings} />
      </main>
      <SiteFooter settings={settings} />
      <WhatsAppFloat number={settings.whatsapp} />
      <VisitTracker />
    </>
  )
}
