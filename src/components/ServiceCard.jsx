import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import ServiceIcon from './ServiceIcon'

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M4 10h12M11 5l5 5-5 5" />
  </svg>
)

// A glass card linking to a service's own page. Pass `category` to show the category icon + label
// (home page), or `index` to show a number (services page).
export default function ServiceCard({ service, category, index, delay = 0 }) {
  const onPointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  }

  return (
    <Reveal delay={delay}>
      <Link to={`/services/${service.slug}`} className="svc-card h-full" onPointerMove={onPointerMove}>
        <div className="relative flex items-center gap-4">
          {category && <ServiceIcon type={category.icon} scale={0.9286} />}
          <div>
            <div className="mb-1.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-lime">
              {category ? category.title : String(index + 1).padStart(2, '0')}
            </div>
            <h3 className="relative text-[1.05rem] font-semibold leading-snug">{service.name}</h3>
          </div>
        </div>
        <span className="go">
          <Arrow />
        </span>
      </Link>
    </Reveal>
  )
}
