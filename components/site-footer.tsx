import Link from 'next/link'
import { BookingButton } from '@/components/booking/booking-button'
import { NewsletterForm } from '@/components/newsletter-form'
import { actionStyles } from '@/components/ui/action'
import { cn } from '@/lib/utils'
import { categories, collections, contact, site, whatsappLink } from '@/lib/site'

const houseLinks = [
  { label: 'Collections', href: '/collections' },
  { label: 'Craftsmanship', href: '/#craft' },
  { label: 'Journal', href: '/journal' },
  { label: 'Visit the salon', href: '/#visit' },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 border-b border-paper/15 py-16 md:grid-cols-12 md:items-end md:py-20">
          <div className="md:col-span-6">
            <p className="font-serif text-[1.7rem] uppercase leading-none tracking-[0.34em]">
              <span className="block max-w-[12ch] font-serif text-[1.35rem] uppercase leading-tight tracking-[0.14em]">
                Shree Radhe Krishna Gems and Jewels
              </span>
            </p>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-paper/65">
              Fine jewellery and private watches, drawn and made by hand in Dubai since 2011.
            </p>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="eyebrow text-paper/55">Letters from the workshop</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-paper/80">
              Four letters a year: new pieces, notes from the bench and the occasional viewing.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Shop">
            <p className="eyebrow text-paper/50">Shop</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/collections?category=${category}`}
                    className="text-paper/75 transition-colors hover:text-paper"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="The house">
            <p className="eyebrow text-paper/50">The house</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm">
              {houseLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-paper/75 transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Collections">
            <p className="eyebrow text-paper/50">Collections</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm">
              {collections.map((collection) => (
                <li key={collection.slug}>
                  <Link
                    href={`/collections/${collection.slug}`}
                    className="text-paper/75 transition-colors hover:text-paper"
                  >
                    {collection.name} — {collection.tagline}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-paper/50">Client care</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm">
              <li>
                <BookingButton className="cursor-pointer text-left text-paper/75 transition-colors hover:text-paper">
                  Book a viewing
                </BookingButton>
              </li>
              <li>
                <a
                  href={whatsappLink('Hello Shree Radhe Krishna Gems and Jewels, I have a question about a piece.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/75 transition-colors hover:text-paper"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="text-paper/75 transition-colors hover:text-paper">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className="text-paper/75 transition-colors hover:text-paper">
                  {contact.phone}
                </a>
              </li>
            </ul>
            <address className="mt-6 text-sm not-italic leading-relaxed text-paper/55">
              {contact.address}
              <br />
              {contact.city}
            </address>
            <BookingButton
              className={cn(
                actionStyles({ variant: 'line' }),
                'mt-6 h-11 border-paper/30 px-5 hover:border-paper hover:bg-paper hover:text-ink',
              )}
            >
              Book a private viewing
            </BookingButton>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-paper/15 py-8 text-xs leading-relaxed text-paper/50 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl">
            © 2026 {site.legalName}. Gold is 18 karat and hallmarked in Dubai. Diamonds from 0.30 ct carry a GIA
            certificate.
          </p>
          <p className="shrink-0">Al Wasl Road, Dubai — since {site.founded}</p>
        </div>
      </div>
    </footer>
  )
}
