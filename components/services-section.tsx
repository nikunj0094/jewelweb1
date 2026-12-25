import { Reveal } from '@/components/reveal'
import { services } from '@/lib/site'

export function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className="border-t border-line">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow text-oxblood">The house</p>
          <h2 id="services-heading" className="mt-4 font-serif text-3xl tracking-[0.1em] text-balance md:text-5xl">
            At your service
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
            Buying a piece should be the easy part. Beyond the salon we look after the ring, the strand and the watch
            for as long as they are worn.
          </p>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 70} className="border-t border-line pt-5">
              <h3 className="font-serif text-2xl tracking-[0.02em]">{service.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{service.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
