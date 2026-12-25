import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PieceCard } from '@/components/piece-card'
import { Reveal } from '@/components/reveal'
import { actionStyles } from '@/components/ui/action'
import { cn } from '@/lib/utils'
import { newPieces } from '@/lib/site'

export function WorkshopSection() {
  return (
    <section id="workshop" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-b border-line pb-6">
          <div>
            <p className="eyebrow text-oxblood">The workshop</p>
            <h2 className="mt-4 font-serif text-3xl tracking-[0.1em] text-balance md:text-5xl">
              New in the workshop
            </h2>
          </div>
          <Link href="/collections" className={cn(actionStyles({ variant: 'text' }), 'mb-1')}>
            Shop all pieces
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {newPieces.map((piece, index) => (
            <Reveal key={piece.slug} delay={index * 90}>
              <PieceCard piece={piece} />
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-sm leading-relaxed text-ink-soft">
          Tap any piece for materials, sizes and a private viewing. Every piece is made in our workshop on Al Wasl
          Road.
        </p>
      </div>
    </section>
  )
}
