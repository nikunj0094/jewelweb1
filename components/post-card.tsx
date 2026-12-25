import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Post } from '@/lib/site'

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group">
      <Link
        href={`/journal/${post.slug}`}
        className="block outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
          />
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="eyebrow text-oxblood">{post.category}</span>
          <span aria-hidden className="h-px w-5 bg-line" />
          <span className="text-xs tracking-[0.06em] text-ink-soft">{post.readTime}</span>
        </div>
        <h3 className="mt-2 font-serif text-[1.55rem] leading-tight tracking-[0.01em] text-balance">{post.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-2 border-b border-line pb-1 text-[11px] uppercase tracking-[0.2em] transition-colors group-hover:border-current">
          Read the note
          <ArrowUpRight
            className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </Link>
    </article>
  )
}
