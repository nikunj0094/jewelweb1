'use client'

import Image from 'next/image'
import { useState } from 'react'
import { PieceDialog } from '@/components/piece-dialog'
import { formatAed, type Piece } from '@/lib/site'

type PieceCardProps = {
  piece: Piece
  priority?: boolean
}

export function PieceCard({ piece, priority = false }: PieceCardProps) {
  const [open, setOpen] = useState(false)

  return (
    <article className="group">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`${piece.name}, ${formatAed(piece.price)} — view details and enquire`}
        className="block w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          <Image
            src={piece.image}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.045]"
          />
          {piece.isNew ? (
            <span className="eyebrow absolute left-0 top-0 bg-background/90 px-3 py-2 text-foreground">New</span>
          ) : null}
        </div>
        <h3 className="pt-4 font-serif text-[1.3rem] leading-snug tracking-[0.01em]">{piece.name}</h3>
        <div className="mt-1.5 flex items-baseline justify-between gap-4">
          <p className="text-sm leading-relaxed text-ink-soft">{piece.material}</p>
          <span className="shrink-0 text-[13px] tabular-nums tracking-[0.04em] text-ink-soft">
            {formatAed(piece.price)}
          </span>
        </div>
      </button>
      <PieceDialog piece={piece} open={open} onOpenChange={setOpen} />
    </article>
  )
}
