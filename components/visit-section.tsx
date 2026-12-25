import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { BookingButton } from '@/components/booking/booking-button'
import { actionStyles } from '@/components/ui/action'
import { cn } from '@/lib/utils'
import { contact, whatsappLink } from '@/lib/site'

export function VisitSection() {
  return (
    <section id="visit" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
        <div className="relative min-h-[300px] sm:min-h-[420px] lg:min-h-[720px]">
          <Image
            src="/images/salon.png"
            alt="The Lulwa salon: limewashed plaster walls, oak and glass display cases, and a linen sofa beside a tall curtained window"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center px-5 py-16 sm:px-10 md:py-24 lg:px-12 lg:py-24 xl:px-20">
          <p className="eyebrow text-oxblood">The salon</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-[0.06em] text-balance md:text-5xl">
            Visit us on Al Wasl Road
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-soft">
            Tea, a quiet room and every piece out of its case. Walk in during opening hours, or book a viewing and we
            will set aside a selection that suits the occasion.
          </p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="eyebrow text-ink-soft">The salon</h3>
              <address className="mt-3 text-[15px] not-italic leading-relaxed">
                {contact.address}
                <br />
                {contact.city}
              </address>
              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(actionStyles({ variant: 'text' }), 'mt-4')}
              >
                Directions
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </div>
            <div>
              <h3 className="eyebrow text-ink-soft">Opening hours</h3>
              <dl className="mt-3 flex flex-col gap-2 text-sm">
                {contact.hours.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex items-baseline justify-between gap-3 whitespace-nowrap border-b border-line pb-2"
                  >
                    <dt>{entry.days}</dt>
                    <dd className="text-ink-soft">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <BookingButton className={actionStyles({ variant: 'solid' })}>Book a private viewing</BookingButton>
            <a
              href={whatsappLink('Hello Lulwa, I would like to visit the salon.')}
              target="_blank"
              rel="noopener noreferrer"
              className={actionStyles({ variant: 'line' })}
            >
              Message on WhatsApp
            </a>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-ink-soft">
            Prefer to call?{' '}
            <a href={contact.phoneHref} className="text-ink underline underline-offset-4">
              {contact.phone}
            </a>
            , {contact.email}
          </p>
        </div>
      </div>
    </section>
  )
}
