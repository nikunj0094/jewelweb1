import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { actionStyles } from '@/components/ui/action'
import { processSteps } from '@/lib/site'

export function CraftSection() {
  return (
    <section id="craft" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden bg-background">
                <Image
                  src="/images/craft-bench.png"
                  alt="A goldsmith holding a gold ring with fine tweezers over a worn wooden bench"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-ink-soft">
                At the bench, Al Wasl Road
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-oxblood">The setting room</p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[0.1em] text-balance md:text-6xl">
              Light, set by hand.
            </h2>
            <p className="mt-6 max-w-xl font-serif text-[1.45rem] leading-[1.35] text-balance md:text-[1.65rem]">
              Fourteen goldsmiths and setters, two microscopes, and no machine in the house that touches a stone.
            </p>
            <div className="mt-5 grid max-w-xl gap-4 text-[15px] leading-relaxed text-ink-soft">
              <p>
                Most jewellery is cast in wax and finished afterwards. We draw each piece at full size, make the band
                and the settings in gold from the start, and set directly into finished metal — slower, and stronger
                for it.
              </p>
              <p>
                The work is checked under the loupe three times: after setting, after polishing, and the morning it
                leaves for the salon.
              </p>
            </div>

            <Reveal className="relative mt-8 aspect-[16/10] overflow-hidden bg-background" delay={80}>
              <Image
                src="/images/craft-setting.png"
                alt="A setter raising a bead of gold to hold a diamond in an 18k ring under a microscope"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-[50%_42%]"
              />
            </Reveal>

            <ol className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {processSteps.map((step, index) => (
                <li key={step.number}>
                  <Reveal delay={index * 80} className="border-t border-line pt-5">
                    <span className="font-serif text-lg text-gold">{step.number}</span>
                    <h3 className="mt-2 font-serif text-2xl tracking-[0.02em]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/journal/inside-the-setting-room" className={actionStyles({ variant: 'line' })}>
                Read: inside the setting room
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              <p className="max-w-[24ch] text-xs leading-relaxed text-ink-soft">
                18k gold, hallmarked at the Dubai Assay Office.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
