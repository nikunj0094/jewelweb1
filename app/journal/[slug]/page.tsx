import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { BookingButton } from '@/components/booking/booking-button'
import { actionStyles } from '@/components/ui/action'
import { getPost, posts } from '@/lib/site'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return { title: 'Note not found' }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  }
}

export default async function JournalPostPage({ params }: Params) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  return (
    <article className="pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <nav aria-label="Breadcrumb">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-xs text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            The journal
          </Link>
        </nav>

        <header className="mx-auto mt-10 max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="eyebrow text-oxblood">{post.category}</span>
            <span aria-hidden className="h-px w-5 bg-line" />
            <span className="text-xs tracking-[0.06em] text-ink-soft">{post.readTime}</span>
          </div>
          <h1 className="mt-5 font-serif text-4xl leading-[1.08] tracking-[0.02em] text-balance md:text-6xl">
            {post.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl font-serif text-xl leading-[1.45] text-ink-soft md:text-2xl">
            {post.excerpt}
          </p>
        </header>

        <figure className="mx-auto mt-12 max-w-5xl">
          <div className="relative aspect-[4/3] overflow-hidden bg-surface md:aspect-[16/9]">
            <Image
              src={post.image}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 1000px, 100vw"
              className="object-cover"
            />
          </div>
        </figure>

        <div className="mx-auto mt-14 grid max-w-2xl gap-10">
          {post.body.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl tracking-[0.03em] md:text-[1.7rem]">{section.heading}</h2>
              <div className="mt-4 grid gap-4 text-[17px] leading-[1.7] text-ink-soft">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="mx-auto mt-16 max-w-2xl border-t border-line pt-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow text-ink-soft">The house</p>
              <p className="mt-2 max-w-sm font-serif text-xl leading-snug">
                Questions about a stone, a size or a piece? We answer within one working day.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <BookingButton className={actionStyles({ variant: 'solid' })}>Book a viewing</BookingButton>
              <Link href="/collections" className={actionStyles({ variant: 'line' })}>
                See the pieces
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </article>
  )
}
