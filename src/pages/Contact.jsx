import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
import Select from '../components/Select'
import { ArrowRight, GitHub, LinkedIn, Mail, Phone, Pin, Upwork } from '../components/Icons'

const channels = [
  { key: 'email', label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { key: 'phone', label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, Icon: Phone },
  { key: 'linkedin', label: 'LinkedIn', value: 'QanitaBokhariOfficial', href: profile.linkedin, Icon: LinkedIn, external: true },
  { key: 'github', label: 'GitHub', value: 'QanitaBokhariOfficial', href: profile.github, Icon: GitHub, external: true },
  { key: 'upwork', label: 'Upwork', value: 'Freelance profile', href: profile.upwork, Icon: Upwork, external: true },
  { key: 'location', label: 'Location', value: `${profile.location} · Remote worldwide`, Icon: Pin },
]

const topics = [
  'Senior QA / Test Automation role',
  'Test architecture consulting',
  'Manual & UAT engagement',
  'API or performance testing',
  'Security / RBAC validation',
  'Something else',
]

const emptyForm = { name: '', email: '', topic: topics[0], message: '' }

// Web3Forms delivers the submission straight to the inbox tied to this key.
// The key is a public client-side identifier by design; it can be rotated from
// the Web3Forms dashboard if it ever gets abused.
const WEB3FORMS_KEY = 'e6316002-e53c-4b1f-86ba-48c79571c19d'
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  // idle | sending | sent | error
  const [status, setStatus] = useState('idle')
  const [leaving, setLeaving] = useState(false)

  // Clear the confirmation on its own: fade it at 2.6s, remove it at 3s.
  useEffect(() => {
    if (status !== 'sent') return undefined
    const fade = setTimeout(() => setLeaving(true), 2600)
    const clear = setTimeout(() => {
      setStatus('idle')
      setLeaving(false)
    }, 3000)
    return () => {
      clearTimeout(fade)
      clearTimeout(clear)
    }
  }, [status])

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
    setStatus('idle')
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please add your name.'
    if (!form.email.trim()) next.email = 'Please add an email address so I can reply.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = 'That email address doesn’t look right.'
    if (form.message.trim().length < 20)
      next.message = 'A couple of sentences about the project helps me reply properly.'
    return next
  }

  const submit = async (event) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = document.getElementById(`field-${Object.keys(found)[0]}`)
      first?.focus()
      return
    }

    setLeaving(false)
    setStatus('sending')
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `${form.topic}: enquiry from ${form.name.trim()}`,
          from_name: 'Portfolio enquiry',
          name: form.name.trim(),
          email: form.email.trim(),
          topic: form.topic,
          message: form.message.trim(),
          // Honeypot: bots fill hidden fields, real visitors leave it empty.
          botcheck: '',
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || result.success === false) throw new Error(result.message || 'Send failed')
      setForm(emptyForm)
      setErrors({})
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHead
        index="06 / Contact"
        eyebrow="Contact"
        title="Let’s talk about your next release."
        lede="Open to senior QA, test automation and test architecture roles, and to consulting engagements. The fastest route is email, and I reply to everything."
      />

      <section className="section">
        <div className="shell contact-grid">
          <Reveal>
            <h2 style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.9rem)', marginBottom: 20 }}>
              Direct channels
            </h2>
            <div className="grid" style={{ gap: 12 }}>
              {channels.map(({ key, label, value, href, Icon, external }) => {
                const inner = (
                  <>
                    <span className="contact-card__icon">
                      <Icon width="18" height="18" />
                    </span>
                    <span>
                      <span className="contact-card__label">{label}</span>
                      <span className="contact-card__value" style={{ display: 'block' }}>
                        {value}
                      </span>
                    </span>
                  </>
                )
                return href ? (
                  <a
                    className="contact-card"
                    key={key}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer noopener' : undefined}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="contact-card" key={key}>
                    {inner}
                  </div>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={90}>
            <form className="form-panel form" onSubmit={submit} noValidate>
              <div>
                <h2 style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.9rem)', marginBottom: 8 }}>
                  Send an enquiry
                </h2>
                <p className="form__note">
                  Send this straight to my inbox. I read everything and reply to every genuine
                  enquiry, usually within a day.
                </p>
              </div>

              <div className="field">
                <label htmlFor="field-name">Your name</label>
                <input
                  id="field-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={update('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                />
                {errors.name && (
                  <span className="field__error" id="error-name">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="field-email">Email address</label>
                <input
                  id="field-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                />
                {errors.email && (
                  <span className="field__error" id="error-email">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="field">
                <span className="field__label" id="label-topic">
                  What is it about?
                </span>
                <Select
                  id="field-topic"
                  name="topic"
                  labelledBy="label-topic"
                  value={form.topic}
                  options={topics}
                  onChange={(topic) => setForm((prev) => ({ ...prev, topic }))}
                />
              </div>

              <div className="field">
                <label htmlFor="field-message">Message</label>
                <textarea
                  id="field-message"
                  value={form.message}
                  onChange={update('message')}
                  placeholder="A little about the product, the team and what you need covered."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span className="field__error" id="error-message">
                    {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn--primary"
                style={{ justifySelf: 'start' }}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
                {status === 'sending' ? null : <ArrowRight />}
              </button>

              {status === 'sent' && (
                <p className={`form__status ${leaving ? 'is-leaving' : ''}`} role="status">
                  Thank you, your message is on its way. I’ll reply to the address you gave, usually
                  within a day.
                </p>
              )}

              {status === 'error' && (
                <p className="form__status form__status--error" role="alert">
                  Something went wrong sending that. Please try again, or write to{' '}
                  <a href={`mailto:${profile.email}`} style={{ textDecoration: 'underline' }}>
                    {profile.email}
                  </a>{' '}
                  directly.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}
