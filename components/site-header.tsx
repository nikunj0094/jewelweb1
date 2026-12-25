'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, Moon, Phone, Sun, X } from 'lucide-react'
import { BookingButton } from '@/components/booking/booking-button'
import { actionStyles } from '@/components/ui/action'
import { cn } from '@/lib/utils'
import { contact, navLinks } from '@/lib/site'

const THEME_KEY = 'lulwa-theme'

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    const stored = window.localStorage.getItem(THEME_KEY)
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const resolve = () => (stored === 'dark' || stored === 'light' ? stored === 'dark' : media.matches)
    setTheme(resolve() ? 'dark' : 'light')

    const onChange = (event: MediaQueryListEvent) => {
      if (!window.localStorage.getItem(THEME_KEY)) setTheme(event.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  function toggleTheme() {
    const root = document.documentElement
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    root.classList.remove('dark', 'light')
    root.classList.add(next)
    try {
      window.localStorage.setItem(THEME_KEY, next)
    } catch {
      // Storage can be unavailable in private mode; the class still applies for this visit.
    }
  }

  function isActive(href: string) {
    return href.startsWith('/') && !href.includes('#') && pathname.startsWith(href)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-500',
        scrolled || menuOpen
          ? 'border-line bg-background/90 backdrop-blur-md'
          : 'border-transparent bg-background/0',
      )}
    >
      <div className="mx-auto grid h-[68px] max-w-[1440px] grid-cols-[1fr_auto] items-center gap-4 px-5 md:h-20 md:grid-cols-[1fr_auto_1fr] md:px-10">
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className="text-[11px] uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-ink aria-[current=page]:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          aria-label="Shree Radhe Krishna Gems and Jewels — home"
          className="justify-self-start font-serif text-[clamp(0.72rem,1.15vw,1.05rem)] uppercase leading-none tracking-[0.16em] md:justify-self-center"
        >
          <span className="pl-[0.16em]">Shree Radhe Krishna Gems and Jewels</span>
        </Link>

        <div className="flex items-center justify-end gap-2 md:gap-4">
          <a
            href={contact.phoneHref}
            className="hidden items-center gap-2 text-[12px] tracking-[0.06em] text-ink-soft transition-colors hover:text-ink lg:inline-flex"
          >
            <Phone className="size-3.5" aria-hidden />
            {contact.phone}
          </a>
          <BookingButton className={cn(actionStyles({ variant: 'solid' }), 'hidden h-10 px-5 sm:inline-flex')}>
            Book a viewing
          </BookingButton>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light appearance' : 'Switch to dark appearance'}
            className="inline-flex size-10 cursor-pointer items-center justify-center border border-line text-ink transition-colors hover:border-ink focus-visible:ring-2 focus-visible:ring-gold"
          >
            {theme === 'dark' ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex size-10 cursor-pointer items-center justify-center border border-line text-ink transition-colors hover:border-ink focus-visible:ring-2 focus-visible:ring-gold md:hidden"
          >
            {menuOpen ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className="border-t border-line bg-background md:hidden">
          <nav aria-label="Mobile" className="flex max-h-[calc(100svh-68px)] flex-col overflow-y-auto px-5 pb-8 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line py-4 font-serif text-2xl tracking-[0.04em]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <BookingButton className={actionStyles({ variant: 'solid' })}>Book a private viewing</BookingButton>
              <a href={contact.phoneHref} className="pt-1 text-center text-sm text-ink-soft">
                {contact.phone}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
