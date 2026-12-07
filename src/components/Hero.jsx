import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import heroTeam from '../assets/images/hero-team.png'

// three.js is large — load it after the page's first paint
const Thinkitive3D = lazy(() => import('./Thinkitive3D'))

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* decorative glossy rings */}
      <span className="loop loop-1" aria-hidden="true" />
      <span className="loop loop-2" aria-hidden="true" />

      <div className="container-x hero-grid">
        <div className="glass-card animate-up">
          {/* team photo behind the copy, darkened so the text stays readable */}
          <div className="glass-bg" aria-hidden="true">
            <img src={heroTeam} alt="" className="animate-kb" />
          </div>
          <span className="hero-eyebrow">Thinking every bit</span>
          <h1 className="hero-title">
            Let's Build Something <span className="em">Extraordinary.</span>
          </h1>
          <p className="hero-lead">
            Thinkitive delivers custom software development, mobile applications, dedicated developers and technology
            solutions that help businesses build faster and scale with confidence.
          </p>
          <div className="flex flex-wrap gap-4 max-[560px]:[&>a]:w-full">
            <Link to="/services" className="btn btn-primary hero-btn">
              Explore Our Services <span className="arr">→</span>
            </Link>
            <Link to="/contact" className="btn btn-ghost hero-btn">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="hero-visual animate-up [animation-delay:0.2s]">
          <Suspense fallback={null}>
            <Thinkitive3D />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
