import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Manrope } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

export const metadata: Metadata = {
  title: 'EducationAdda — Coaching for Classes 8th to 12th | Muzaffarpur',
  description:
    'Offline coaching by Vikash Sir for Classes 8th to 12th, CBSE & Bihar Board, English medium. Smart classes, science practicals and library in Sujawapur, Muzaffarpur.',
  generator: 'v0.app',
  icons: { icon: '/images/favicon.png' },
}

export const viewport: Viewport = {
  themeColor: '#174a3c',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
