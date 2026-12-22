import { Link } from '../router'
import { profile, services, skillGroups } from '../data/profile'
import { projects } from '../data/projects'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import ProjectCard from '../components/ProjectCard'
import CTA from '../components/CTA'
import { ArrowRight, Check, Pin } from '../components/Icons'
import portrait from '../assets/portrait.png'

const runLines = [
  { name: 'rbac › auditor cannot edit admin records', ms: '412 ms' },
  { name: 'payments › bill payment, happy path', ms: '1.2 s' },
  { name: 'api › 80 endpoints, contract check', ms: '3.8 s' },
  { name: 'booking › reservation to trip execution', ms: '2.1 s' },
  { name: 'regression › p0 suite, ios + android', ms: '6.4 s' },
]

function RunCard() {
  return (
    <div className="runcard" aria-hidden="true">
      <div className="runcard__bar">
        <span className="runcard__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="runcard__title">release-regression.spec</span>
      </div>
      <div className="runcard__body">
        {runLines.map((line, i) => (
          <div className="runline" key={line.name} style={{ animationDelay: `${600 + i * 180}ms` }}>
            <span className="runline__tick">
              <Check width="10" height="10" />
            </span>
            <span className="runline__name">{line.name}</span>
            <span className="runline__ms">{line.ms}</span>
          </div>
        ))}
        <div className="runcard__foot">
          <span>
            <span className="runcard__pass">5 passed</span> · 0 failed
          </span>
          <span>14.0 s</span>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const featured = projects.filter((project) => project.featured).slice(0, 4)

  return (
    <>
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__glow" />
        <div className="hero__glow hero__glow--copper" />
        <div className="hero__beams" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="shell hero__inner">
          <div>
            <Reveal>
              <p className="eyebrow">Senior Software Quality Engineer</p>
              <h1>
                Quality that holds up <em>under release pressure.</em>
              </h1>
              <p className="hero__sub">{profile.tagline}</p>

              <div className="hero__roles">
                {profile.roles.map((role) => (
                  <span key={role}>{role}</span>
                ))}
              </div>

              <div className="hero__actions">
                <Link to="/projects" className="btn btn--primary">
                  View my work <ArrowRight />
                </Link>
                <Link to="/contact" className="btn btn--ghost">
                  Contact me
                </Link>
              </div>

              <div className="hero__meta">
                <span>
                  <i className="status-dot" /> Open to senior QA roles
                </span>
                <span>
                  <Pin width="14" height="14" /> {profile.location} · Remote
                </span>
              </div>
            </Reveal>
          </div>

          <RunCard />
        </div>
      </section>

      <div className="shell">
        <div className="statband">
          {profile.stats.map((stat, i) => (
            <Reveal className="statband__item" key={stat.label} delay={i * 70}>
              <div className="statband__value">{stat.value}</div>
              <div className="statband__label">{stat.label}</div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Intro / about teaser */}
      <section className="section">
        <div className="shell split">
          <Reveal className="sticky-aside reveal--left">
            <p className="eyebrow">About</p>
            <div className="avatar-row">
              <span className="avatar">
                <img
                  src={portrait}
                  alt={`${profile.name}, ${profile.title}`}
                  width="460"
                  height="460"
                  loading="lazy"
                />
              </span>
              <span>
                <strong>{profile.name}</strong>
                <span>{profile.title}</span>
              </span>
            </div>
            <p className="quote">
              Six years of manual testing, four building automation frameworks from scratch.
            </p>
          </Reveal>

          <Reveal delay={90} className="reveal--right">
            <p className="lede" style={{ marginBottom: 22 }}>
              I’m {profile.firstName}, a Senior Software Quality Engineer working across fintech,
              banking, transportation, internal audit, healthcare and media platforms.
            </p>
            <p style={{ color: 'var(--ink-2)' }}>
              My work spans both ends of QA: writing and executing the structured manual coverage
              that proves a product behaves correctly for every role, and architecting the
              Playwright, Selenium, Pytest and Cypress frameworks that keep that proof running on
              every pipeline build. Lately that has meant leading QA across three concurrent client
              engagements and mentoring two junior QA engineers.
            </p>
            <div className="chip-row" style={{ marginTop: 26 }}>
              {['Test Architecture', 'Shift-Left Testing', 'RBAC Validation', 'CI/CD Integration', 'Mobile QA'].map(
                (item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ),
              )}
            </div>
            <Link to="/about" className="link-arrow" style={{ marginTop: 28 }}>
              More about my background <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            eyebrow="Services"
            title="What I take ownership of"
            lede="From a first test plan to a regression suite running in your pipeline, each engagement shaped around how your team actually ships."
          />
          <div className="grid grid--3">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={i * 60}>
                <article className="card" style={{ height: '100%' }}>
                  <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120} style={{ marginTop: 34 }}>
            <Link to="/services" className="link-arrow">
              See the full service breakdown <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Featured projects */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Selected work"
            title="Case studies"
            lede="Platforms in transportation, aviation compliance, payments and rail transit, each written up with the testing approach, the tooling and the outcome."
          />
          <div className="grid grid--2">
            {featured.map((project, i) => (
              <ProjectCard key={project.slug} project={project} delay={i * 70} />
            ))}
          </div>
          <Reveal delay={120} style={{ marginTop: 34 }}>
            <Link to="/projects" className="link-arrow">
              All {projects.length} case studies <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Skills teaser */}
      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            eyebrow="Toolbox"
            title="Tools I work in every week"
            lede="Automation frameworks, API and performance tooling, cloud services, and the test-management stack that keeps evidence where the team can find it."
          />
          <div className="grid grid--3">
            {skillGroups.slice(0, 6).map((group, i) => (
              <Reveal key={group.title} delay={i * 55}>
                <div className="skill-group" style={{ height: '100%' }}>
                  <h3>{group.title}</h3>
                  <div className="chip-row">
                    {group.items.slice(0, 6).map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120} style={{ marginTop: 34 }}>
            <Link to="/skills" className="link-arrow">
              Full skills & technologies <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  )
}
