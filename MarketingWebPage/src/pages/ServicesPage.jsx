import { SERVICES } from '../data/services'
import CtaBand from '../components/CtaBand'
import Reveal from '../components/Reveal'
import ServiceCard from '../components/ServiceCard'
import ServiceIcon from '../components/ServiceIcon'
import usePageTitle from '../hooks/usePageTitle'

export default function ServicesPage() {
  usePageTitle('Services')

  return (
    <div className="animate-fade">
      <header className="container-x pb-10 pt-[calc(var(--nav-h)+80px)] text-center">
        <span className="eyebrow animate-up">What we do</span>
        <h1 className="animate-up mt-6 text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em] [animation-delay:0.1s]">
          Our <span className="grad-text">Services</span>
        </h1>
        <p className="animate-up mx-auto mt-5 max-w-[40em] text-[1.1rem] text-muted [animation-delay:0.2s]">
          Software development, mobile applications, dedicated teams, technology expertise and quality assurance —
          everything you need to take your product from idea to launch.
        </p>
      </header>

      <div className="container-x">
        {SERVICES.map((cat) => (
          <section key={cat.id} id={cat.id} className="py-11">
            <Reveal className="mb-6 flex items-center gap-[18px] border-l-[3px] border-brand pl-5 max-[560px]:gap-3 max-[560px]:pl-3.5">
              <ServiceIcon type={cat.icon} />
              <h2 className="text-[clamp(1.4rem,2.6vw,2rem)] font-bold leading-tight text-sky">
                {cat.title}
                <small className="mt-1 block text-[0.9rem] font-medium text-muted">{cat.items.length} services</small>
              </h2>
            </Reveal>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5 max-[560px]:grid-cols-1">
              {cat.items.map((service, i) => (
                <ServiceCard key={service.slug} service={service} index={i} delay={i * 0.05} />
              ))}
            </div>
          </section>
        ))}

        <CtaBand className="mb-[90px] mt-12" text="Tell us what you need and we'll come back with a plan and a quote." />
      </div>
    </div>
  )
}
