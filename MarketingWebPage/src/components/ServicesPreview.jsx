import { Link } from 'react-router-dom'
import { ALL_SERVICES, FEATURED } from '../data/services'
import Reveal from './Reveal'
import ServiceCard from './ServiceCard'

// Home-page preview: a handful of services, the rest sit behind "Explore more services".
export default function ServicesPreview() {
  const featured = FEATURED.map((slug) => ALL_SERVICES.find((s) => s.slug === slug)).filter(Boolean)
  const remaining = ALL_SERVICES.length - featured.length

  return (
    <section className="bg-[linear-gradient(180deg,#bcd9ee_0,var(--color-navy-950)_220px)] pb-16 pt-[150px]">
      <div className="container-x">
        <div className="mb-12 text-center">
          <Reveal as="span" className="eyebrow">What we do</Reveal>
          <Reveal as="h2" delay={0.08} className="mt-6 text-[clamp(2rem,4.4vw,3.2rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
            Our <span className="grad-text">Services</span>
          </Reveal>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(310px,1fr))] gap-5 max-[560px]:grid-cols-1">
          {featured.map((service, i) => (
            <ServiceCard key={service.slug} service={service} category={service.category} delay={i * 0.06} />
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col items-center gap-3.5 text-center">
          <Link to="/services" className="btn btn-primary">
            Explore more services <span className="arr">→</span>
          </Link>
          <span className="text-[0.95rem] text-muted">
            + {remaining} more services across software, technology, mobile and testing
          </span>
        </Reveal>
      </div>
    </section>
  )
}
