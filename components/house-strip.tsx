import { press, stats } from '@/lib/site'

export function HouseStrip() {
  return (
    <section aria-label="The house in numbers and in print" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:py-16 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col border-t border-line pt-5">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-serif text-[2.1rem] leading-none tracking-[0.01em] md:text-5xl lg:text-[3.4rem]">
                {stat.value}
              </dd>
              <dd className="mt-3 max-w-[22ch] text-sm leading-relaxed text-ink-soft">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col items-center gap-6 border-t border-line py-10 md:flex-row md:justify-between md:gap-10">
          <p className="eyebrow shrink-0 text-ink-soft">As featured in</p>
          <ul className="flex flex-wrap items-baseline justify-center gap-x-8 gap-y-3 md:justify-end md:gap-x-10">
            {press.map((title) => (
              <li
                key={title.name}
                className={`font-serif text-lg tracking-[0.05em] text-ink/60 md:text-xl ${title.italic ? 'italic' : ''}`}
              >
                {title.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
