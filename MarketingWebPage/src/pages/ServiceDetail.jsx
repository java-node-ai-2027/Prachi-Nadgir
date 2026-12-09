import { Link, Navigate, useParams } from 'react-router-dom'
import { ALL_SERVICES, getService } from '../data/services'
import CtaBand from '../components/CtaBand'
import ProcessSteps from '../components/ProcessSteps'
import Reveal from '../components/Reveal'
import ServiceCard from '../components/ServiceCard'
import ServiceIcon from '../components/ServiceIcon'
import usePageTitle from '../hooks/usePageTitle'

const Check = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" className="mt-0.5 h-5 w-5 flex-none text-lime" aria-hidden="true">
    <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)
  usePageTitle(service?.name)

  if (!service) return <Navigate to="/services" replace />

  const { category } = service
  // related: other services in the same category first, then the rest — three in total
  const related = [
    ...ALL_SERVICES.filter((s) => s.category.id === category.id && s.slug !== slug),
    ...ALL_SERVICES.filter((s) => s.category.id !== category.id),
  ].slice(0, 3)
  const quoteLink = `/contact?service=${service.slug}`

  return (
    <div className="animate-fade">
      {/* intro */}
      <header className="container-x grid items-center gap-12 pb-16 pt-[calc(var(--nav-h)+64px)] min-[961px]:grid-cols-[1.1fr_0.9fr]">
        <div>
          <nav aria-label="Breadcrumb" className="animate-up mb-6 flex flex-wrap items-center gap-2 text-sm text-muted">
            <Link to="/services" className="hover:text-white">Services</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services" className="hover:text-white">{category.title}</Link>
          </nav>
          <h1 className="animate-up text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em] [animation-delay:0.08s]">
            {service.name}
          </h1>
          <p className="animate-up mt-5 max-w-[34em] text-[1.12rem] text-muted [animation-delay:0.16s]">{service.summary}</p>
          <div className="animate-up mt-8 flex flex-wrap gap-4 [animation-delay:0.24s]">
            <Link to={quoteLink} className="btn btn-primary">
              Request a Quote <span className="arr">→</span>
            </Link>
            <Link to="/services" className="btn btn-ghost">All services</Link>
          </div>
        </div>

        <aside className="animate-up rounded-[28px] border border-white/15 bg-white/[0.06] p-8 backdrop-blur-xl [animation-delay:0.2s]">
          <div className="mb-5 flex items-center gap-4">
            <ServiceIcon type={category.icon} />
            <h2 className="text-lg font-semibold text-sky">What you get</h2>
          </div>
          <ul className="grid gap-4">
            {service.points.map((p) => (
              <li key={p} className="flex gap-3">
                <Check />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </aside>
      </header>

      {/* process */}
      <section className="container-x py-14">
        <Reveal as="h2" className="mb-8 text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold tracking-[-0.02em]">
          How we <span className="grad-text">work</span>
        </Reveal>
        <ProcessSteps />
      </section>

      {/* related */}
      <section className="container-x py-14">
        <Reveal as="h2" className="mb-8 text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold tracking-[-0.02em]">
          Related <span className="grad-text">services</span>
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5 max-[560px]:grid-cols-1">
          {related.map((s, i) => (
            <ServiceCard key={s.slug} service={s} category={s.category} delay={i * 0.06} />
          ))}
        </div>
      </section>

      <div className="container-x pb-[90px] pt-8">
        <CtaBand
          title={`Ready to talk about ${service.name}?`}
          text="Tell us about your project and we'll get back to you with a plan and a quote."
          to={quoteLink}
        />
      </div>
    </div>
  )
}
