import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { BookingButton } from '@/components/booking/booking-button'
import { PieceCard } from '@/components/piece-card'
import { Reveal } from '@/components/reveal'
import { actionStyles } from '@/components/ui/action'
import { collections, getCollection, piecesInCollection } from '@/lib/site'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const collection = getCollection(slug)
  if (!collection) return { title: 'Collection not found' }
  return {
    title: `The ${collection.name} collection`,
    description: collection.description,
    openGraph: {
      title: `The ${collection.name} collection — Shree Radhe Krishna Gems and Jewels`,
      description: collection.tagline,
      images: [{ url: collection.image }],
    },
  }
}

export default async function CollectionPage({ params }: Params) {
  const { slug } = await params
  const collection = getCollection(slug)
  if (!collection) notFound()

  const items = piecesInCollection(slug)
  const others = collections.filter((item) => item.slug !== slug)

  return (
    <article className="pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <nav aria-label="Breadcrumb">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-xs text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            All collections
          </Link>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <header className="lg:col-span-6">
            <p className="eyebrow text-oxblood">Collection</p>
            <h1 className="mt-4 font-serif text-5xl uppercase leading-none tracking-[0.14em] md:text-8xl">
              {collection.name}
            </h1>
            <p className="mt-5 font-serif text-2xl italic text-ink-soft md:text-3xl">{collection.tagline}</p>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink-soft">{collection.description}</p>
          </header>
          <figure className="lg:col-span-5 lg:col-start-8">
            <div className="relative aspect-[4/5] overflow-hidden bg-surface">
              <Image
                src={collection.image}
                alt={`${collection.name} — ${collection.tagline}`}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </figure>
        </div>

        <section aria-labelledby="collection-pieces" className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b border-line pb-5">
            <h2 id="collection-pieces" className="font-serif text-2xl tracking-[0.1em] md:text-3xl">
              Pieces in {collection.name}
            </h2>
            <p className="text-sm text-ink-soft">
              {items.length} {items.length === 1 ? 'piece' : 'pieces'} — made to order or in the salon
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((piece, index) => (
              <Reveal key={piece.slug} delay={index * 80}>
                <PieceCard piece={piece} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-line pt-10">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h2 className="font-serif text-2xl tracking-[0.1em] md:text-3xl">Continue through the house</h2>
            <BookingButton className={actionStyles({ variant: 'line' })}>Book a private viewing</BookingButton>
          </div>
          <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/collections/${item.slug}`}
                className="group block outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-xl tracking-[0.03em]">{item.name}</h3>
                  <span className="shrink-0 font-serif text-sm italic text-ink-soft">{item.tagline}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  )
}
