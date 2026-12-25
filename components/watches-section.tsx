import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PieceCard } from '@/components/piece-card'
import { Reveal } from '@/components/reveal'
import { actionStyles } from '@/components/ui/action'
import { cn } from '@/lib/utils'
import { pieces } from '@/lib/site'

const watches = pieces.filter((piece) => piece.category === 'Watches')

export function WatchesSection() {
  return (
    <section aria-labelledby="watches-heading" className="border-t border-line">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-oxblood">Watches</p>
            <h2
              id="watches-heading"
              className="mt-4 font-serif text-3xl leading-[1.15] tracking-[0.07em] text-balance md:text-5xl"
            >
              Independent watches, made in series of thirty
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-soft">
              Two models, assembled for us by an independent maker in the Jura: hand-turned dials, small-series
              movements and no name on the face. Each watch is numbered on the case back and serviced by us for as
              long as you wear it.
            </p>
            <Link href="/collections?category=Watches" className={cn(actionStyles({ variant: 'line' }), 'mt-8')}>
              Explore the watches
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {watches.map((watch, index) => (
              <Reveal key={watch.slug} delay={index * 100}>
                <PieceCard piece={watch} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
