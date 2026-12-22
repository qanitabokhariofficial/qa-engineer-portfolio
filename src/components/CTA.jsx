import { Link } from '../router'
import { ArrowRight } from './Icons'
import Reveal from './Reveal'

export default function CTA({
  title = 'Looking for a QA engineer who owns quality end to end?',
  body = 'Open to senior QA, test automation and test architecture roles, as well as consulting engagements.',
  primary = { to: '/contact', label: 'Get in touch' },
  secondary = { to: '/projects', label: 'See case studies' },
}) {
  return (
    <section className="section section--tight">
      <div className="shell">
        <Reveal className="cta">
          <div className="cta__aurora" aria-hidden="true" />
          <h2>{title}</h2>
          <p>{body}</p>
          <div className="cta__actions">
            <Link to={primary.to} className="btn btn--light">
              {primary.label} <ArrowRight />
            </Link>
            {secondary && (
              <Link to={secondary.to} className="btn btn--light">
                {secondary.label}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
