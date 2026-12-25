import type { Metadata } from 'next'
import { PostCard } from '@/components/post-card'
import { posts } from '@/lib/site'

export const metadata: Metadata = {
  title: 'The journal',
  description:
    'Notes from the bench: how we choose a pearl, how stones are set by hand, and how to find a ring size at home.',
}

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 md:px-10 md:pb-32 md:pt-40">
      <header>
        <p className="eyebrow text-oxblood">The journal</p>
        <h1 className="mt-5 max-w-4xl font-serif text-4xl uppercase leading-[0.98] tracking-[0.12em] text-balance md:text-7xl">
          Notes from the bench
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-soft">
          Stones, craft and care — written by the people who choose the pearls and set the stones, usually between
          jobs.
        </p>
      </header>

      <div className="mt-14 grid gap-x-6 gap-y-14 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  )
}
