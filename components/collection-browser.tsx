'use client'

import { useState } from 'react'
import { PieceCard } from '@/components/piece-card'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'
import { categories, pieces, type Category } from '@/lib/site'

type Filter = 'All' | Category

const filters: Filter[] = ['All', ...categories]

export function CollectionBrowser({ initialCategory }: { initialCategory?: Category }) {
  const [active, setActive] = useState<Filter>(initialCategory ?? 'All')
  const visible = active === 'All' ? pieces : pieces.filter((piece) => piece.category === active)

  return (
    <div>
      <div
        role="group"
        aria-label="Filter pieces by category"
        className="flex flex-wrap items-center gap-2 border-b border-line pb-6"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={cn(
              'h-9 cursor-pointer border px-4 text-[11px] uppercase tracking-[0.18em] transition-colors focus-visible:ring-2 focus-visible:ring-gold',
              active === filter
                ? 'border-ink bg-ink text-paper'
                : 'border-line text-ink-soft hover:border-ink hover:text-ink',
            )}
          >
            {filter}
          </button>
        ))}
        <p className="ml-auto text-xs text-ink-soft" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((piece, index) => (
          <Reveal key={piece.slug} delay={Math.min(index, 5) * 60}>
            <PieceCard piece={piece} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}
