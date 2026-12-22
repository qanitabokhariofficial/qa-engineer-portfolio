import { skillGroups, toolkit } from '../data/profile'
import PageHead from '../components/PageHead'
import SectionHead from '../components/SectionHead'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'

export default function Skills() {
  return (
    <>
      <PageHead
        index="05 — Skills"
        eyebrow="Skills & technologies"
        title="The stack behind the work."
        lede="Automation frameworks, API and performance tooling, cloud and database testing, and the test-management and CI/CD systems that hold it all together."
      />

      <section className="section">
        <div className="shell">
          <SectionHead eyebrow="Toolkit" title="Tools in regular use" />
          <Reveal className="toolkit">
            {toolkit.map((tool) => (
              <div className="tool-tile" key={tool.name} title={tool.name}>
                <b>{tool.mark}</b>
                <span>{tool.name}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="shell">
          <SectionHead
            eyebrow="By discipline"
            title="Capabilities, grouped"
            lede="No percentage bars — just what I use, grouped the way QA work actually divides up."
          />
          <div className="grid grid--3">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 45}>
                <div className="skill-group" style={{ height: '100%' }}>
                  <h3>{group.title}</h3>
                  <div className="chip-row">
                    {group.items.map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="See the stack applied in practice"
        body="Each case study records exactly which of these tools the engagement used, and what for."
        primary={{ to: '/projects', label: 'Read the case studies' }}
        secondary={{ to: '/contact', label: 'Get in touch' }}
      />
    </>
  )
}
