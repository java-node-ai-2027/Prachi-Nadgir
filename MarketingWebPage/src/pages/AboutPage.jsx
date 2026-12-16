import { useRef } from 'react'
import { Link } from 'react-router-dom'
import aboutImg from '../assets/images/about-hero.png'
import { SERVICES } from '../data/services'
import CtaBand from '../components/CtaBand'
import ProcessSteps from '../components/ProcessSteps'
import Reveal from '../components/Reveal'
import ServiceIcon from '../components/ServiceIcon'
import usePageTitle from '../hooks/usePageTitle'

// NOTE: all copy on this page is DRAFT — no facts (dates, numbers, clients) are claimed.
const VALUES = [
  {
    title: 'Quality first',
    text: 'We build and test with care, so what ships is dependable.',
    icon: <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3zM9 12l2 2 4-4" />,
  },
  {
    title: 'Clear communication',
    text: 'Plain language, regular demos and honest updates — no surprises.',
    icon: <path d="M4 5h16v11H9l-5 4V5z" />,
  },
  {
    title: 'Built to scale',
    text: 'Architecture and code that can grow along with your business.',
    icon: <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />,
  },
  {
    title: 'Long-term partnership',
    text: 'We stay involved after launch, supporting and improving what we build.',
    icon: <path d="M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3 3-5 6-5s6 2 6 5M17 11a3 3 0 100-6M21 20c0-2.5-1.5-4-4-4.6" />,
  },
]

// Image in a glass frame that tilts toward the pointer, with a slow zoom and a moving light sweep.
function AnimatedImage() {
  const frame = useRef(null)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onMove = (e) => {
    if (reduce || !frame.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    frame.current.style.setProperty('--rx', `${(-py * 8).toFixed(2)}deg`)
    frame.current.style.setProperty('--ry', `${(px * 10).toFixed(2)}deg`)
  }
  const onLeave = () => {
    frame.current?.style.setProperty('--rx', '0deg')
    frame.current?.style.setProperty('--ry', '0deg')
  }

  return (
    <div className="tilt-wrap relative animate-up [animation-delay:0.2s]" onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* pulsing glow behind the frame */}
      <div aria-hidden="true" className="absolute -inset-6 animate-glow rounded-[40px] bg-[radial-gradient(closest-side,rgba(79,141,245,0.55),rgba(169,208,74,0.18)_60%,transparent)] blur-2xl" />

      <div ref={frame} className="tilt-frame relative">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] border border-white/15 bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
          <img src={aboutImg} alt="A three-dimensional emblem glowing on a dark monitor" className="h-full w-full animate-zoom-slow object-cover" />
          {/* moving light sweep */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-y-[-20%] left-0 w-[55%] animate-sweep bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.22)_50%,transparent_70%)]" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[28px] shadow-[inset_0_0_80px_rgba(5,11,28,0.55)]" />
        </div>

        <div className="absolute -bottom-5 left-6 animate-float rounded-2xl border border-white/15 bg-navy-900/80 px-4 py-2.5 text-sm font-semibold backdrop-blur-xl">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-lime shadow-[0_0_10px_var(--color-lime)]" />
          Thinking every bit
        </div>
      </div>
    </div>
  )
}

export default function AboutPage() {
  usePageTitle('About us')

  return (
    <div className="animate-fade">
      {/* hero */}
      <header className="container-x grid items-center gap-14 pb-20 pt-[calc(var(--nav-h)+64px)] min-[961px]:grid-cols-[0.95fr_1.05fr]">
        <div>
          <span className="eyebrow animate-up">About us</span>
          <h1 className="animate-up mt-6 text-[clamp(2.4rem,5.2vw,4.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em] [animation-delay:0.08s]">
            We are <span className="grad-text">Thinkitive</span>
          </h1>
          <p className="animate-up mt-6 max-w-[32em] text-[1.12rem] text-muted [animation-delay:0.16s]">
            A technology company that helps businesses turn ideas into dependable software, mobile applications and
            digital products.
          </p>
          <div className="animate-up mt-8 flex flex-wrap gap-4 [animation-delay:0.24s]">
            <Link to="/contact" className="btn btn-primary">
              Request a Quote <span className="arr">→</span>
            </Link>
            <Link to="/services" className="btn btn-ghost">Our services</Link>
          </div>
        </div>
        <AnimatedImage />
      </header>

      {/* who we are */}
      <section className="container-x grid gap-10 py-16 min-[961px]:grid-cols-[0.8fr_1.2fr]">
        <Reveal as="h2" className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.02em]">
          Who we <span className="grad-text">are</span>
        </Reveal>
        <Reveal delay={0.1} className="grid gap-5 text-[1.08rem] leading-[1.85] text-muted">
          <p>
            Thinkitive Technologies is a software and technology company. We help businesses of all sizes turn ideas
            into dependable software, mobile applications and digital products — and we back them with dedicated
            developers when they need to move faster.
          </p>
          <p>
            Our approach is simple: understand the problem first, build with care, and stay accountable after launch.
            Whether you need a custom platform, a mobile app, an extra team or a thorough round of testing, we think
            through every bit of it.
          </p>
        </Reveal>
      </section>

      {/* values */}
      <section className="container-x py-16">
        <Reveal as="h2" className="mb-8 text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold tracking-[-0.02em]">
          What we <span className="grad-text">value</span>
        </Reveal>
        <div className="grid gap-5 min-[700px]:grid-cols-2 min-[1000px]:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.07} className="group rounded-[20px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-lime/50">
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--color-brand),var(--color-bright))] text-white transition group-hover:rotate-6">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
                  {v.icon}
                </svg>
              </span>
              <h3 className="mb-2 text-lg font-semibold">{v.title}</h3>
              <p className="text-[0.95rem] text-muted">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* what we do */}
      <section className="container-x py-16">
        <Reveal as="h2" className="mb-8 text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold tracking-[-0.02em]">
          What we <span className="grad-text">do</span>
        </Reveal>
        <div className="grid gap-5 min-[700px]:grid-cols-2">
          {SERVICES.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 0.06}>
              <Link to={{ pathname: '/services', hash: `#${cat.id}` }} className="svc-card h-full">
                <div className="relative flex items-center gap-4">
                  <ServiceIcon type={cat.icon} />
                  <div>
                    <h3 className="text-[1.1rem] font-semibold leading-snug text-sky">{cat.title}</h3>
                    <p className="mt-1 text-[0.9rem] text-muted">{cat.items.length} services</p>
                  </div>
                </div>
                <span className="go" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* how we work */}
      <section className="container-x py-16">
        <Reveal as="h2" className="mb-8 text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold tracking-[-0.02em]">
          How we <span className="grad-text">work</span>
        </Reveal>
        <ProcessSteps />
      </section>

      <div className="container-x pb-[90px] pt-10">
        <CtaBand text="Tell us about your project and we'll get back to you with a plan and a quote." />
      </div>
    </div>
  )
}
