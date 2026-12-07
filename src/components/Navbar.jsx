import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { SERVICES } from '../data/services'
import ServiceIcon from './ServiceIcon'

const Chevron = ({ className = '' }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" className={`h-3.5 w-3.5 transition-transform duration-200 ${className}`}>
    <path d="M5 8l5 5 5-5" />
  </svg>
)

export function BrandLogo({ small = false }) {
  return (
    <Link
      to="/"
      aria-label="Thinkitive — home"
      className="flex shrink-0 items-center"
    >
      <img
        src="/images/logo1.png"
        alt="Thinkitive"
        className={`object-contain ${
          small
            ? "h-8 w-auto max-w-[150px]"
            : "h-12 w-auto max-w-[210px]"
        }`}
      />
    </Link>
  )
}

const linkBase =
  'flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[0.95rem] font-semibold text-[#dbe6fb] transition-colors hover:bg-white/10 hover:text-white'
const linkActive = ({ isActive }) => `${linkBase} ${isActive ? 'bg-white/10 !text-white' : ''}`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [accordion, setAccordion] = useState(false)
  const [megaPinned, setMegaPinned] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDrawer(false)
        setMegaPinned(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // lock page scroll behind the mobile drawer
  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawer])

  const closeAll = () => {
    setDrawer(false)
    setMegaPinned(false)
  }

  const surface = scrolled || drawer
  const megaShown = megaPinned
    ? 'visible translate-y-0 opacity-100 pointer-events-auto'
    : 'invisible translate-y-3 opacity-0 pointer-events-none group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:pointer-events-auto'

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] transition duration-300 ${
          surface ? 'bg-navy-950/90 shadow-[0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl backdrop-saturate-150' : ''
        }`}
      >
        <div className="container-x flex h-full items-center justify-between gap-6">
          <BrandLogo />

          <ul className="hidden h-full items-center gap-1.5 min-[901px]:flex">
            <li>
              <NavLink to="/" end className={linkActive}>Home</NavLink>
            </li>

            {/* Services — hover (or click on the chevron) opens the mega menu */}
            <li className="group flex h-full items-center">
              <NavLink to="/services" className={linkActive} onClick={closeAll} aria-haspopup="true" aria-expanded={megaPinned}>
                Services
                <Chevron className="group-hover:rotate-180" />
              </NavLink>
              <div
                className={`absolute left-1/2 top-[calc(var(--nav-h)-6px)] w-[min(1200px,94vw)] -translate-x-1/2 rounded-3xl border border-white/10 bg-navy-950/90 p-8 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.65)] backdrop-blur-2xl backdrop-saturate-150 transition duration-300 ${megaShown}`}
              >
                <div className="grid grid-cols-[1.15fr_1.15fr_1.15fr_1fr] gap-7">
                  {SERVICES.map((cat) => (
                    <div key={cat.id} className="border-l-[3px] border-brand pl-5">
                      <div className="mb-4 flex items-center gap-3.5">
                        <ServiceIcon type={cat.icon} />
                        <h3 className="text-[1.05rem] font-semibold leading-snug text-sky">{cat.title}</h3>
                      </div>
                      <ul className="grid gap-1">
                        {cat.items.map((item) => (
                          <li key={item.slug}>
                            <Link
                              to={`/services/${item.slug}`}
                              onClick={closeAll}
                              className="-ml-2.5 block rounded-[10px] px-2.5 py-[7px] text-[0.95rem] text-[#d6e0f5] transition-all hover:bg-bright/15 hover:pl-4 hover:text-white"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </li>

            <li>
              <NavLink to="/about" className={linkActive}>About</NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={linkActive}>Contact</NavLink>
            </li>
          </ul>

          <Link to="/contact" className="btn btn-primary btn-sm hidden min-[901px]:inline-flex">
            Get a Quote
          </Link>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={drawer}
            onClick={() => setDrawer((v) => !v)}
            className="relative grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/10 min-[901px]:hidden"
          >
            <span className={`block h-0.5 w-5 rounded bg-white transition ${drawer ? 'rotate-45' : '-translate-y-1.5'}`} />
            <span className={`absolute block h-0.5 w-5 rounded bg-white transition ${drawer ? 'opacity-0' : ''}`} />
            <span className={`absolute block h-0.5 w-5 rounded bg-white transition ${drawer ? '-rotate-45' : 'translate-y-1.5'}`} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <nav
        aria-label="Mobile"
        className={`fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-[49] overflow-auto bg-navy-950/95 px-[5%] pb-10 pt-5 backdrop-blur-xl transition-transform duration-300 min-[901px]:hidden ${
          drawer ? 'translate-x-0' : 'pointer-events-none translate-x-full'
        }`}
      >
        <Link to="/" onClick={closeAll} className="flex w-full items-center justify-between border-b border-white/10 px-1 py-4 text-lg font-semibold">
          Home
        </Link>

        <div>
          <button
            type="button"
            onClick={() => setAccordion((v) => !v)}
            aria-expanded={accordion}
            className="flex w-full items-center justify-between border-b border-white/10 px-1 py-4 text-lg font-semibold"
          >
            Services
            <Chevron className={accordion ? 'rotate-180' : ''} />
          </button>
          {accordion && (
            <div className="pb-3.5 pt-2.5">
              {SERVICES.map((cat) => (
                <div key={cat.id}>
                  <h4 className="mb-1.5 mt-3.5 flex items-center gap-3 text-[0.98rem] font-semibold text-sky">
                    <ServiceIcon type={cat.icon} scale={0.714} />
                    {cat.title}
                  </h4>
                  {cat.items.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      onClick={closeAll}
                      className="block py-2 pl-[52px] text-[0.95rem] text-[#d6e0f5]"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        <Link to="/about" onClick={closeAll} className="flex w-full items-center justify-between border-b border-white/10 px-1 py-4 text-lg font-semibold">
          About
        </Link>
        <Link to="/contact" onClick={closeAll} className="flex w-full items-center justify-between border-b border-white/10 px-1 py-4 text-lg font-semibold">
          Contact
        </Link>
        <Link to="/contact" onClick={closeAll} className="btn btn-primary mt-6 w-full">
          Get a Quote
        </Link>
      </nav>
    </>
  )
}
