import { PROCESS } from '../data/services'
import Reveal from './Reveal'

// "How we work" — four numbered steps (shared by the About and service pages).
export default function ProcessSteps() {
  return (
    <ol className="grid gap-5 min-[700px]:grid-cols-2 min-[1000px]:grid-cols-4">
      {PROCESS.map((step, i) => (
        <Reveal
          as="li"
          key={step.title}
          delay={i * 0.07}
          className="rounded-[20px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl"
        >
          <div className="mb-3 text-[0.78rem] font-bold tracking-[0.14em] text-lime">{String(i + 1).padStart(2, '0')}</div>
          <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
          <p className="text-[0.95rem] text-muted">{step.text}</p>
        </Reveal>
      ))}
    </ol>
  )
}
