import { useEffect, useMemo, useState } from 'react'
import { Link } from '../router'
import { useRouter } from '../routerContext'
import { getProject, projects, sectionMeta } from '../data/projects'
import { profile } from '../data/profile'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'
import { ArrowLeft, ArrowRight, Check, GitHub } from '../components/Icons'
import NotFound from './NotFound'

function SectionBody({ sectionKey, value }) {
  if (sectionKey === 'overview') return <p className="lede">{value}</p>

  if (sectionKey === 'modules') {
    return (
      <div className="modules">
        {value.map((module) => (
          <div className="module-row" key={module.name}>
            <strong>{module.name}</strong>
            <span>{module.detail}</span>
          </div>
        ))}
      </div>
    )
  }

  if (sectionKey === 'tools') {
    return (
      <div className="chip-row">
        {value.map((tool) => (
          <span className="chip" key={tool}>
            {tool}
          </span>
        ))}
      </div>
    )
  }

  if (sectionKey === 'results') {
    return (
      <div className="result-grid">
        {value.map((item) => (
          <div className="result-row" key={item}>
            <Check width="17" height="17" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <ul className="case-list">
      {value.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function CaseStudy({ slug }) {
  const project = getProject(slug)
  const { navigate } = useRouter()
  const [active, setActive] = useState('')

  const sections = useMemo(
    () =>
      project
        ? sectionMeta
            .filter((meta) => {
              const value = project.sections[meta.key]
              return Array.isArray(value) ? value.length > 0 : Boolean(value)
            })
            .map((meta, i) => ({ ...meta, number: String(i + 1).padStart(2, '0') }))
        : [],
    [project],
  )

  // Scroll-spy for the section index.
  useEffect(() => {
    if (sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    )
    sections.forEach((section) => {
      const node = document.getElementById(section.key)
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [sections])

  if (!project) return <NotFound />

  const index = projects.findIndex((p) => p.slug === project.slug)
  const prev = projects[index - 1]
  const next = projects[index + 1]

  const jump = (key) => (event) => {
    event.preventDefault()
    const node = document.getElementById(key)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    node?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    setActive(key)
  }

  return (
    <>
      <header className="page-head">
        <div className="shell page-head__inner">
          <Reveal>
            <button
              type="button"
              className="link-arrow"
              style={{ marginBottom: 22 }}
              onClick={() => navigate('/projects')}
            >
              <ArrowLeft /> All case studies
            </button>

            <div className="project-card__meta" style={{ marginBottom: 16 }}>
              <strong>{project.domain}</strong>
              <span>{project.platform}</span>
              <span>{project.period}</span>
            </div>

            <h1>{project.name}</h1>
            <p className="lede" style={{ marginTop: 20 }}>
              {project.blurb}
            </p>

            <div className="chip-row" style={{ marginTop: 24 }}>
              <span className="chip" style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}>
                {project.role}
              </span>
              {project.clientUrl && (
                <a className="chip" href={project.clientUrl} target="_blank" rel="noreferrer noopener">
                  {project.client} ↗
                </a>
              )}
            </div>

            {project.highlights?.length > 0 && (
              <div className="case-hero__stats">
                {project.highlights.map((item) => (
                  <div className="case-hero__stat" key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </header>

      <div className="shell case">
        <aside className="case__toc" aria-label="Case study sections">
          <h4>Sections</h4>
          {sections.map((section) => (
            <a
              key={section.key}
              href={`#${section.key}`}
              onClick={jump(section.key)}
              className={active === section.key ? 'is-active' : ''}
            >
              <em>{section.number}</em>
              {section.label}
            </a>
          ))}
        </aside>

        <div className="case__body">
          {sections.map((section) => (
            <Reveal as="section" className="case-section" id={section.key} key={section.key}>
              <div className="case-section__head">
                <em>{section.number}</em>
                <h2>{section.label}</h2>
              </div>
              <SectionBody sectionKey={section.key} value={project.sections[section.key]} />
            </Reveal>
          ))}

          <Reveal as="section" className="case-section">
            <div className="case-section__head">
              <em>{String(sections.length + 1).padStart(2, '0')}</em>
              <h2>Code & Repositories</h2>
            </div>
            <p style={{ color: 'var(--ink-2)' }}>
              Client work on this engagement sits in private repositories and cannot be shared
              publicly. Public code samples and framework examples are on my GitHub profile, and
              I’m happy to walk through framework structure, test design or specific suites in a
              call.
            </p>
            <div className="chip-row" style={{ marginTop: 20 }}>
              <a className="btn btn--ghost btn--sm" href={profile.github} target="_blank" rel="noreferrer noopener">
                <GitHub width="15" height="15" /> GitHub profile
              </a>
              <Link to="/contact" className="btn btn--ghost btn--sm">
                Request a walkthrough
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="shell">
        <nav className="case-nav" aria-label="Case study pagination">
          {prev ? (
            <Link to={`/projects/${prev.slug}`} className="link-arrow">
              <ArrowLeft /> {prev.name}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/projects/${next.slug}`} className="link-arrow">
              {next.name} <ArrowRight />
            </Link>
          )}
        </nav>
      </div>

      <CTA
        title="Want this level of coverage on your product?"
        body="I can start from a single release or take ownership of quality end to end."
        primary={{ to: '/contact', label: 'Get in touch' }}
        secondary={{ to: '/projects', label: 'More case studies' }}
      />
    </>
  )
}
