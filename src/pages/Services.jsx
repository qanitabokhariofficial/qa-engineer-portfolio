import { services } from '../data/profile'
import PageHead from '../components/PageHead'
import SectionHead from '../components/SectionHead'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'

const engagement = [
  {
    title: 'Understand the product',
    body: 'Walk the application, read the requirements and map the roles, modules and workflows that actually carry risk.',
  },
  {
    title: 'Plan the coverage',
    body: 'Test plan, test cases and a priority split — what gates the release (P0) and what can follow behind it.',
  },
  {
    title: 'Execute and report',
    body: 'Manual execution tracked in TestRail, Zephyr or Jira, with defects raised, triaged and driven to retest sign-off.',
  },
  {
    title: 'Automate what repeats',
    body: 'The stable regression path moves into a Page Object Model framework and runs on every pipeline build.',
  },
  {
    title: 'Prove release readiness',
    body: 'Release-readiness review, release notes and a documented view of what was tested and what is still open.',
  },
]

export default function Services() {
  return (
    <>
      <PageHead
        index="03 — Services"
        eyebrow="Services"
        title="Testing services, shaped around how you ship."
        lede="Manual, automation, API, performance, security and mobile testing — delivered either as a full QA ownership engagement or as a focused piece of work on a single release."
      />

      <section className="section">
        <div className="shell">
          <div className="grid grid--2">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={i * 55}>
                <article className="card" style={{ height: '100%' }}>
                  <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <ul className="ticklist">
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            eyebrow="How an engagement runs"
            title="From first walkthrough to release sign-off"
            lede="The same sequence whether it is a three-week audit or ongoing ownership of a product's quality."
          />
          <div className="timeline">
            {engagement.map((step, i) => (
              <Reveal className="tl-item" key={step.title} delay={i * 55}>
                <div className="tl-item__period">Step {String(i + 1).padStart(2, '0')}</div>
                <h3>{step.title}</h3>
                <p className="tl-item__lead" style={{ marginBottom: 0 }}>
                  {step.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Deliverables"
            title="What you actually receive"
            lede="Artifacts a team can keep using after the engagement ends — not a verbal hand-off."
          />
          <div className="grid grid--3">
            {[
              { t: 'Test plans & test cases', d: 'Documented in TestRail, Zephyr, Jira or Excel — whichever your team already lives in.' },
              { t: 'Automation framework', d: 'Page Object Model suite in Playwright, Selenium, Pytest or Cypress, wired into your CI pipeline.' },
              { t: 'Defect logs', d: 'Reproducible defect reports with evidence, tracked through to retest sign-off.' },
              { t: 'API test suite', d: 'Endpoint coverage runnable locally and in the pipeline, with secrets handled properly.' },
              { t: 'Security findings report', d: 'RBAC validation results and OWASP ZAP passive scan findings in a formal written report.' },
              { t: 'Release-readiness review', d: 'A clear view of what was tested, what passed and what remains open, plus release notes.' },
            ].map((item, i) => (
              <Reveal key={item.t} delay={i * 50}>
                <article className="card" style={{ height: '100%' }}>
                  <h3>{item.t}</h3>
                  <p>{item.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Need an extra pair of eyes before the next release?"
        body="Tell me what you're shipping and where it hurts — I'll tell you honestly whether I'm the right fit."
        primary={{ to: '/contact', label: 'Start a conversation' }}
        secondary={{ to: '/projects', label: 'See the work' }}
      />
    </>
  )
}
