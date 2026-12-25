import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Instrument_Sans } from 'next/font/google'
import './globals.css'
import { BookingProvider } from '@/components/booking/booking-provider'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SiteLoader } from '@/components/site-loader'
import { MarqueeStrip } from '@/components/marquee-strip'

const display = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const body = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const themeScript = `(function(){try{var s=localStorage.getItem('lulwa-theme');if(s==='dark'||s==='light'){document.documentElement.classList.add(s)}}catch(e){}})()`

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Shree Radhe Krishna Gems and Jewels — Fine jewellery and private watches, Dubai',
    template: '%s — Shree Radhe Krishna Gems and Jewels',
  },
  description:
    'Shree Radhe Krishna Gems and Jewels is a small jewellery house on Al Wasl Road, Dubai. Pearls, diamonds and 18k gold drawn, set and finished by hand in our own workshop since 2011.',
  keywords: [
    'fine jewellery Dubai',
    'handmade gold jewellery',
    'pearl jewellery',
    'rose gold crescent ring',
    'independent watches',
    'Al Wasl Road jeweller',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Shree Radhe Krishna Gems and Jewels',
    title: 'Shree Radhe Krishna Gems and Jewels — Fine jewellery and private watches, Dubai',
    description:
      'Pearls, diamonds and 18k gold drawn, set and finished by hand on Al Wasl Road, Dubai — and watches assembled for us in the Jura.',
    images: [{ url: '/images/hero.png', width: 864, height: 1152, alt: 'A freshwater pearl pendant on an 18k gold chain' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shree Radhe Krishna Gems and Jewels — Fine jewellery and private watches, Dubai',
    description: 'Hand-made jewellery and private watches from a small house on Al Wasl Road, Dubai.',
    images: ['/images/hero.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f4f0' },
    { media: '(prefers-color-scheme: dark)', color: '#0e0d0c' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} bg-background`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-svh bg-background text-foreground">
        <SiteLoader />
        <MarqueeStrip />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-paper"
        >
          Skip to content
        </a>
        <BookingProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </BookingProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
