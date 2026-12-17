import { whatsappLink } from '@/lib/content'
import { WhatsAppIcon } from './whatsapp-icon'

export function WhatsAppFloat({ number }: { number: string }) {
  const href = whatsappLink(number, 'Hello Vikash Sir, I want to know more about admission at EducationAdda.')
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with EducationAdda on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-foreground shadow-lg ring-4 ring-background transition-transform hover:scale-105"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-30 motion-reduce:hidden" aria-hidden="true" />
      <WhatsAppIcon className="relative size-7" />
    </a>
  )
}
