import { Link } from 'react-router-dom'
import Reveal from './Reveal'

// Closing call-to-action. `to` is usually /contact (optionally with ?service=slug).
export default function CtaBand({
  title = "Let's Build Something Extraordinary.",
  text,
  to = '/contact',
  label = 'Request a Quote',
  className = '',
}) {
  return (
    <Reveal
      className={`mx-auto rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(53,121,190,0.35),rgba(169,208,74,0.14))] px-10 py-14 text-center backdrop-blur-xl max-[560px]:px-6 max-[560px]:py-10 ${className}`}
    >
      <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] font-extrabold tracking-[-0.02em]">{title}</h2>
      {text && <p className="mx-auto mt-3 max-w-[36em] text-muted">{text}</p>}
      <Link to={to} className="btn btn-primary mt-6">
        {label} <span className="arr">→</span>
      </Link>
    </Reveal>
  )
}
