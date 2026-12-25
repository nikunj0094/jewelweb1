import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CollectionBrowser } from '@/components/collection-browser'
import { categories, collections, pieces, type Category } from '@/lib/site'

export const metadata: Metadata = {
  title: 'The collections',
  description:
    'Every Shree Radhe Krishna Gems and Jewels piece — pearl, diamond and 18k gold jewellery from our workshop on Al Wasl Road, and independent watches made in series of thirty.',
}

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const initialCategory = categories.includes(category as Category) ? (category as Category) : undefined

  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 md:px-10 md:pb-32 md:pt-40">
      <header>
        <p className="eyebrow text-oxblood">The collections</p>
        <h1 className="mt-5 max-w-4xl font-serif text-4xl uppercase leading-[0.98] tracking-[0.12em] text-balance md:text-7xl">
          Every piece, one hand
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-soft">
          {pieces.length} pieces of pearl, diamond and 18k gold jewellery from our own workshop, and two watches made
          for us in series of thirty. Tap any piece for its materials, sizes and a private viewing.
        </p>
      </header>

      <nav
        aria-label="Collections"
        className="mt-12 grid gap-x-6 gap-y-7 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        {collections.map((collection) => (
          <Link
            key={collection.slug}
            href={`/collections/${collection.slug}`}
            className="group flex flex-col outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span className="font-serif text-2xl tracking-[0.03em]">{collection.name}</span>
            <span className="mt-1 font-serif text-base italic text-ink-soft">{collection.tagline}</span>
            <span className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ink-soft transition-colors group-hover:text-ink">
              View collection
              <ArrowUpRight
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          </Link>
        ))}
      </nav>

      <div className="mt-12">
        <CollectionBrowser initialCategory={initialCategory} />
      </div>
    </div>
  )
}
