import Reveal from './Reveal'

// "Grow your presence." section — glass shapes are drawn on a 1170×658 SVG canvas
// and scale with the stage so everything keeps the proportions of the design reference.
export default function GrowPresence() {
  return (
    <section className="grow" aria-labelledby="grow-title">
      <div className="grow-stage">
        <svg className="grow-shapes" viewBox="0 0 1170 658" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="grow-left" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".10" />
              <stop offset="1" stopColor="#fff" stopOpacity=".72" />
            </linearGradient>
            <linearGradient id="grow-right" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".55" />
              <stop offset="1" stopColor="#fff" stopOpacity=".06" />
            </linearGradient>
          </defs>
          <line x1="0" y1="175" x2="80" y2="175" stroke="#fff" strokeOpacity=".55" strokeWidth="1" />
          <path
            d="M0,175 H277 V455 A25,25 0 0 1 252,480 H208 A25,25 0 0 0 183,505 V572 A25,25 0 0 1 158,597 H40 L0,560 Z"
            fill="url(#grow-left)"
            stroke="#fff"
            strokeOpacity=".4"
            strokeWidth="1"
          />
          <path
            d="M822,212 A24,24 0 0 1 846,188 H1014 A24,24 0 0 1 1038,212 V231 A24,24 0 0 0 1062,255 H1126 A24,24 0 0 1 1150,279 V370 H1038 V290 H846 A24,24 0 0 1 822,266 Z"
            fill="url(#grow-right)"
            stroke="#fff"
            strokeOpacity=".5"
            strokeWidth="1"
          />
        </svg>

        <Reveal className="grow-photo grow-photo-1" role="img" aria-label="Professional carrying a laptop" />
        <Reveal className="grow-photo grow-photo-2" delay={0.15} role="img" aria-label="Two colleagues reviewing wireframes at a desk" />

        <div className="grow-copy">
          <Reveal as="h2" id="grow-title">
            <span>Grow your</span>
            <b>presence.</b>
          </Reveal>
          <Reveal as="p" delay={0.12}>
            We'll help turn your ideas into scalable software and mobile apps, with expert developers and the right
            technology.
          </Reveal>
        </div>
      </div>
    </section>
  )
}
