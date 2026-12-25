import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { BookingButton } from '@/components/booking/booking-button'
import { actionStyles } from '@/components/ui/action'

const letters = 'Lulwa'.split('')

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[68px] md:pt-20">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4 pt-6 md:pt-8">
          <p className="eyebrow text-ink-soft">
            <span className="sm:hidden">Fine jewellery, Dubai</span>
            <span className="hidden sm:inline">Fine jewellery and private watches</span>
          </p>
          <p className="eyebrow hidden text-ink-soft lg:block">Al Wasl Road, Dubai</p>
          <p className="eyebrow shrink-0 text-ink-soft">Since 2011</p>
        </div>

        <h1
          aria-label="Lulwa"
          className="mt-8 flex select-none justify-center overflow-hidden pl-[0.15em] font-serif text-[clamp(3.3rem,15vw,13.5rem)] font-light uppercase leading-[0.86] tracking-[0.15em] md:mt-12"
        >
          {letters.map((letter, index) => (
            <span key={index} aria-hidden className="hero-letter" style={{ '--i': index } as CSSProperties}>
              {letter}
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-8 pb-14 md:mt-14 md:grid-cols-12 md:items-end md:gap-10 md:pb-20">
          <div className="order-2 flex flex-col md:order-1 md:col-span-4 md:pb-2">
            <p className="max-w-[22ch] font-serif text-[1.7rem] leading-[1.22] tracking-[0.01em] text-balance md:text-[2rem]">
              A small house on Al Wasl Road, setting pearls, diamonds and gold by hand.
            </p>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-soft">
              Fourteen goldsmiths and setters, one bench of gouache drawings, and a few independent watches made for
              us in series of thirty.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/collections" className={actionStyles({ variant: 'solid' })}>
                Explore the collection
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              <BookingButton className={actionStyles({ variant: 'text' })}>Book a private viewing</BookingButton>
            </div>
          </div>

          <figure className="order-1 md:order-2 md:col-span-8">
            <div className="relative aspect-[4/3] overflow-hidden bg-surface sm:aspect-[16/11]">
              <Image
                src="/images/hero.png"
                alt="A freshwater pearl pendant on a fine 18k gold chain, worn with a polished gold hoop earring"
                fill
                priority
                sizes="(min-width: 768px) 66vw, 100vw"
                className="object-cover object-[34%_60%]"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs leading-relaxed text-ink-soft">
              <span>The Layla pearl pendant — freshwater pearl, 18k yellow gold</span>
              <span className="hidden shrink-0 sm:inline">Photographed at the salon</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
