import { useState } from 'react'
import { profile } from '../data/profile'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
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

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
    setSent(false)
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

  const submit = (event) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = document.getElementById(`field-${Object.keys(found)[0]}`)
      first?.focus()
      return
    }
    // Frontend-only: compose the message and hand it to the visitor's mail client.
    const subject = `${form.topic}: enquiry from ${form.name.trim()}`
    const body = `${form.message.trim()}\n\n--\n${form.name.trim()}\n${form.email.trim()}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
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
                  This form opens your own email client with the message ready to send. Nothing is
                  stored or sent through a third-party service.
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

              <button type="submit" className="btn btn--primary" style={{ justifySelf: 'start' }}>
                Open in my email app <ArrowRight />
              </button>

              {sent && (
                <p className="form__status" role="status">
                  Your email app should be opening with the message ready. If nothing happened,
                  write to{' '}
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
