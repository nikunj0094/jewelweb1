import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'
import { collections } from '@/lib/site'

type Collection = (typeof collections)[number]

function CollectionCard({
  collection,
  aspect,
  sizes,
}: {
  collection: Collection
  aspect: string
  sizes: string
}) {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group block outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <div className={cn('relative overflow-hidden bg-surface', aspect)}>
        <Image
          src={collection.image}
          alt={`${collection.name} — ${collection.tagline}`}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <h3 className="font-serif text-2xl tracking-[0.03em] md:text-[1.75rem]">{collection.name}</h3>
          <p className="mt-1 font-serif text-base italic text-ink-soft md:text-lg">{collection.tagline}</p>
        </div>
        <ArrowUpRight
          className="mb-1 size-4 shrink-0 text-ink-soft transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
          aria-hidden
        />
      </div>
    </Link>
  )
}

export function CollectionsSection() {
  const layla = collections.find((collection) => collection.slug === 'layla')
  const bahri = collections.find((collection) => collection.slug === 'bahri')
  const nakhl = collections.find((collection) => collection.slug === 'nakhl')
  const hilal = collections.find((collection) => collection.slug === 'hilal')

  if (!layla || !bahri || !nakhl || !hilal) return null

  return (
    <section aria-labelledby="collections-heading" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-oxblood">The collections</p>
          <h2
            id="collections-heading"
            className="mt-4 font-serif text-3xl tracking-[0.1em] text-balance md:text-5xl"
          >
            Four collections, one hand
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
            Each begins with a drawing and stays in the workshop from the first cut to the final polish. No seasonal
            drops — pieces are added when they are right, and kept for as long as they are wanted.
          </p>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <CollectionCard collection={layla} aspect="aspect-[3/4]" sizes="(min-width: 768px) 40vw, 100vw" />
            <p className="mt-8 max-w-sm border-t border-line pt-4 text-sm leading-relaxed text-ink-soft">
              Pearls chosen by hand at the source, 18k gold alloyed for us in Dubai, and every stone cut and set in
              the same building on Al Wasl Road.
            </p>
          </Reveal>
          <div className="flex flex-col gap-12 md:col-span-7">
            <Reveal delay={90}>
              <CollectionCard collection={bahri} aspect="aspect-[16/10]" sizes="(min-width: 768px) 56vw, 100vw" />
            </Reveal>
            <div className="grid grid-cols-2 gap-x-5 gap-y-12">
              <Reveal delay={140}>
                <CollectionCard collection={nakhl} aspect="aspect-[3/4]" sizes="(min-width: 768px) 27vw, 50vw" />
              </Reveal>
              <Reveal delay={220} className="md:translate-y-10">
                <CollectionCard collection={hilal} aspect="aspect-[3/4]" sizes="(min-width: 768px) 27vw, 50vw" />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
