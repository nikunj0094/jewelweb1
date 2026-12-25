'use client'

import Image from 'next/image'
import { ArrowUpRight, X } from 'lucide-react'
import { useBooking } from '@/components/booking/booking-provider'
import { actionStyles } from '@/components/ui/action'
import { Dialog, DialogClose, DialogContent } from '@/components/ui/dialog'
import { formatAed, getCollection, mailtoLink, whatsappLink, type Piece } from '@/lib/site'

type PieceDialogProps = {
  piece: Piece
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PieceDialog({ piece, open, onOpenChange }: PieceDialogProps) {
  const { openBooking } = useBooking()
  const collection = getCollection(piece.collection)
  const message = `Hello Shree Radhe Krishna Gems and Jewels, I would like to ask about the ${piece.name} (${piece.material}, ${formatAed(piece.price)}).`
  const subject = `Enquiry — ${piece.name}`

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0">
        <DialogClose
          className="absolute right-3 top-3 z-10 inline-flex size-10 items-center justify-center bg-background/80 text-ink backdrop-blur-sm transition-colors hover:bg-background focus-visible:ring-2 focus-visible:ring-gold"
          aria-label="Close"
        >
          <X className="size-4" aria-hidden />
        </DialogClose>
        <div className="grid sm:grid-cols-2">
          <div className="relative min-h-64 bg-surface sm:min-h-[620px]">
            <Image
              src={piece.image}
              alt={`${piece.name} — ${piece.material}`}
              fill
              sizes="(min-width: 640px) 380px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <p className="eyebrow text-oxblood">
              {collection ? `The ${collection.name} collection` : 'Watches'}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight tracking-[0.02em]">{piece.name}</h2>
            <p className="mt-2 text-sm text-ink-soft">{piece.material}</p>
            <p className="mt-5 font-serif text-2xl tracking-[0.02em]">{formatAed(piece.price)}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{piece.description}</p>

            <dl className="mt-6 border-t border-line text-sm">
              {piece.specs.map((spec) => (
                <div key={spec.label} className="flex gap-4 border-b border-line py-2.5">
                  <dt className="w-24 shrink-0 text-[11px] uppercase tracking-[0.18em] text-ink-soft">{spec.label}</dt>
                  <dd className="leading-relaxed">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-col gap-3">
              <button
                type="button"
                className={actionStyles({ variant: 'solid' })}
                onClick={() => {
                  onOpenChange(false)
                  openBooking(piece.name)
                }}
              >
                Book a private viewing
              </button>
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className={actionStyles({ variant: 'line' })}
              >
                Enquire on WhatsApp
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink-soft">
              Or write to{' '}
              <a href={mailtoLink(subject, message)} className="text-ink underline underline-offset-4">
                salon@lulwa.ae
              </a>{' '}
              — we reply within one working day.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
