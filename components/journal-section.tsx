import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PostCard } from '@/components/post-card'
import { Reveal } from '@/components/reveal'
import { actionStyles } from '@/components/ui/action'
import { cn } from '@/lib/utils'
import { posts } from '@/lib/site'

export function JournalSection() {
  return (
    <section aria-labelledby="journal-heading" className="pb-20 md:pb-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-b border-line pb-6">
          <div>
            <p className="eyebrow text-oxblood">The journal</p>
            <h2 id="journal-heading" className="mt-4 font-serif text-3xl tracking-[0.1em] text-balance md:text-5xl">
              From the journal
            </h2>
          </div>
          <Link href="/journal" className={cn(actionStyles({ variant: 'text' }), 'mb-1')}>
            View all notes
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 90}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
