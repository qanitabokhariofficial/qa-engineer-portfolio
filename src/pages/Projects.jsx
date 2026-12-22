import { useMemo, useState } from 'react'
import { projects } from '../data/projects'
import PageHead from '../components/PageHead'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'

const filters = [
  { id: 'all', label: 'All work' },
  { id: 'automation', label: 'Automation' },
  { id: 'manual', label: 'Manual & UAT' },
  { id: 'api', label: 'API' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'security', label: 'Security' },
]

const matches = (project, filter) => {
  if (filter === 'all') return true
  if (filter === 'mobile') return /iOS|Android|Mobile/i.test(project.platform)
  return Boolean(project.sections[filter])
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const visible = useMemo(() => projects.filter((p) => matches(p, filter)), [filter])

  return (
    <>
      <PageHead
        index="04 — Projects"
        eyebrow="Projects & case studies"
        title="Seven engagements, written up in full."
        lede="Each case study follows the same structure — overview, modules, manual and automation coverage, framework architecture, API, performance, security, tooling and results — so you can jump straight to the part that matters to you."
      >
        <div className="chip-row" style={{ marginTop: 30 }} role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className="chip"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              style={
                filter === item.id
                  ? { background: 'var(--ink)', color: 'var(--paper)', borderColor: 'var(--ink)' }
                  : undefined
              }
            >
              {item.label}
            </button>
          ))}
        </div>
      </PageHead>

      <section className="section">
        <div className="shell">
          {visible.length > 0 ? (
            <div className="grid grid--2">
              {visible.map((project, i) => (
                <ProjectCard key={project.slug} project={project} delay={i * 60} />
              ))}
            </div>
          ) : (
            <Reveal>
              <p className="lede">No case studies match that filter.</p>
            </Reveal>
          )}
        </div>
      </section>

      <CTA
        title="Curious how this would look on your product?"
        body="Happy to walk through the testing approach behind any of these engagements in more detail."
        primary={{ to: '/contact', label: 'Get in touch' }}
        secondary={{ to: '/skills', label: 'Skills & technologies' }}
      />
    </>
  )
}
