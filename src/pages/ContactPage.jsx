import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import laptopImg from '../assets/images/laptop-carpet.png'
import { ALL_SERVICES, SERVICES, getService } from '../data/services'
import usePageTitle from '../hooks/usePageTitle'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Set VITE_CONTACT_ENDPOINT (see .env.example) to POST enquiries as JSON to your backend / form service.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT

export default function ContactPage() {
  usePageTitle('Contact')
  const [params] = useSearchParams()
  // arriving from a service page ("Request a Quote") pre-selects that service
  const preselected = getService(params.get('service'))?.slug ?? ''

  const [values, setValues] = useState({ name: '', email: '', phone: '', service: preselected, comment: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed

  const onChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
    if (status !== 'sending') setStatus('idle')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!EMAIL_RE.test(values.email.trim())) next.email = 'Please enter a valid email address.'
    setErrors(next)
    if (Object.keys(next).length) return

    const payload = { ...values, serviceName: getService(values.service)?.name ?? '' }
    setStatus('sending')
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error(`Request failed (${res.status})`)
      } else {
        console.info('Contact form submitted (no VITE_CONTACT_ENDPOINT set — nothing was sent)', payload)
      }
      setValues({ name: '', email: '', phone: '', service: '', comment: '' })
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('failed')
    }
  }

  return (
    <div className="animate-fade">
      {/* slightly transparent laptop banner, fading into the page */}
      <div
        aria-hidden="true"
        className="relative h-[clamp(240px,34vw,440px)] overflow-hidden [mask-image:linear-gradient(#000_50%,transparent)]"
      >
        <img
          src={laptopImg}
          alt=""
          className="absolute inset-0 h-full w-full animate-kb object-cover opacity-40 [object-position:50%_40%] [transform:scale(1.06)]"
        />
      </div>

      <div className="container-x relative -mt-[30px] grid items-start gap-[clamp(32px,6vw,90px)] pb-[110px] pt-5 min-[861px]:-mt-[60px] min-[861px]:grid-cols-[1fr_1.05fr]">
        <div className="animate-up">
          <h2 className="mb-[22px] text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em]">
            We are here to help!
          </h2>
          <p className="max-w-[30em] text-[1.08rem] leading-[1.9] tracking-[0.01em] text-muted">
            Let us know how we can best serve you. Use the contact form to email us and tell us about your software,
            mobile or technology needs. It's an honor to support you in your journey towards building something
            extraordinary.
          </p>
        </div>

        <form onSubmit={onSubmit} noValidate className="animate-up grid gap-[18px] [animation-delay:0.15s]">
          <Field label="Name" error={errors.name}>
            <input id="c-name" name="name" type="text" placeholder="Name" autoComplete="name" value={values.name} onChange={onChange} className="field-input" aria-invalid={!!errors.name} />
          </Field>
          <Field label="Email" error={errors.email}>
            <input id="c-email" name="email" type="email" placeholder="Email" autoComplete="email" value={values.email} onChange={onChange} className="field-input" aria-invalid={!!errors.email} />
          </Field>
          <Field label="Phone number">
            <input id="c-phone" name="phone" type="tel" placeholder="Phone number" autoComplete="tel" value={values.phone} onChange={onChange} className="field-input" />
          </Field>
          <Field label="Service you're interested in">
            <select id="c-service" name="service" value={values.service} onChange={onChange} className="field-input field-select">
              <option value="">Service (optional)</option>
              {SERVICES.map((cat) => (
                <optgroup key={cat.id} label={cat.title}>
                  {ALL_SERVICES.filter((s) => s.category.id === cat.id).map((s) => (
                    <option key={s.slug} value={s.slug}>{s.name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>
          <Field label="Comment">
            <textarea id="c-comment" name="comment" placeholder="Comment" value={values.comment} onChange={onChange} className="field-input min-h-[150px] resize-y" />
          </Field>

          <button type="submit" disabled={status === 'sending'} className="send-btn justify-self-start disabled:opacity-60 max-[560px]:justify-self-stretch">
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          {status === 'sent' && (
            <div role="status" className="animate-fade rounded-lg border border-lime/50 bg-lime/10 px-[18px] py-4 text-[0.95rem] text-[#dff0b0]">
              {ENDPOINT
                ? "Thank you! We've received your message and will get back to you shortly."
                : 'Thank you! (Demo mode — no form endpoint is configured yet, so nothing was actually sent.)'}
            </div>
          )}
          {status === 'failed' && (
            <div role="alert" className="rounded-lg border border-[#ff7a7a]/50 bg-[#ff7a7a]/10 px-[18px] py-4 text-[0.95rem] text-[#ffc2c2]">
              Sorry, something went wrong sending your message. Please try again.
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

function Field({ label, error, children }) {
  const id = children.props.id
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">{label}</label>
      {children}
      {error && <span className="mt-1.5 block text-[0.8rem] text-[#ff9a9a]">{error}</span>}
    </div>
  )
}
