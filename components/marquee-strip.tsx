const items = [
  'Fine jewellery',
  'Made by hand',
  '18k gold',
  'Natural diamonds',
  'Private watches',
  'Dubai',
]

export function MarqueeStrip() {
  const repeatedItems = [...items, ...items]

  return (
    <section aria-label="House highlights" className="marquee-strip" aria-hidden="false">
      <div className="marquee-strip__track">
        {repeatedItems.map((item, index) => (
          <span className="marquee-strip__item" key={`${item}-${index}`}>
            {item}
            <span aria-hidden="true" className="marquee-strip__diamond" />
          </span>
        ))}
      </div>
    </section>
  )
}
