import { profile, experience, education, achievements, languages } from '../data/profile'
import { getProject } from '../data/projects'
import { Link } from '../router'
import PageHead from '../components/PageHead'
import SectionHead from '../components/SectionHead'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'
import { Award, Grad, ArrowRight } from '../components/Icons'
import portrait from '../assets/portrait.png'

export default function About() {
  return (
    <>
      <PageHead
        index="02 / About"
        eyebrow="About me"
        title="The person behind the test plans."
        lede={profile.summary}
      />

      <section className="section">
        <div className="shell split">
          <Reveal className="sticky-aside reveal--left">
            <div className="portrait-frame">
              <div className="portrait">
                <img
                  src={portrait}
                  alt={`${profile.name}, ${profile.title}`}
                  width="460"
                  height="460"
                  loading="lazy"
                />
              </div>
            </div>
            <p className="portrait-caption">
              {profile.name} · {profile.location}
            </p>
            <p className="eyebrow" style={{ marginTop: 30 }}>
              How I work
            </p>
            <p className="quote">
              A release should be a non-event. Everything surprising happens earlier.
            </p>
          </Reveal>
          <div className="grid grid--2">
            {profile.approach.map((item, i) => (
              <Reveal key={item.title} delay={i * 60}>
                <article className="card" style={{ height: '100%' }}>
                  <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="experience">
        <div className="shell">
          <SectionHead
            eyebrow="Professional experience"
            title="Where I’ve done the work"
            lede="Six years across consulting, product and freelance engagements, from compatibility testing a digital bank to leading QA on three concurrent client platforms."
          />

          <div className="timeline">
            {experience.map((job, i) => (
              <Reveal className="tl-item" key={job.id} delay={i * 50}>
                <div className="tl-item__period">{job.period}</div>
                <h3>{job.role}</h3>
                <div className="tl-item__org">
                  <a href={job.companyUrl} target="_blank" rel="noreferrer noopener">
                    {job.company}
                  </a>
                  <i>·</i>
                  <span>{job.location}</span>
                  <i>·</i>
                  <span>{job.industry}</span>
                </div>
                <p className="tl-item__lead">{job.lead}</p>
                <ul className="tl-item__points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="chip-row">
                  {job.tools.map((tool) => (
                    <span className="chip" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
                {job.projects?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 18 }}>
                    {job.projects.map((slug) => {
                      const project = getProject(slug)
                      if (!project) return null
                      return (
                        <Link key={slug} to={`/projects/${slug}`} className="link-arrow">
                          {project.name} case study <ArrowRight />
                        </Link>
                      )
                    })}
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="education">
        <div className="shell">
          <SectionHead eyebrow="Education & recognition" title="Qualifications and awards" />

          <div className="grid grid--2">
            {education.map((item, i) => (
              <Reveal key={item.degree} delay={i * 60}>
                <article className="award" style={{ height: '100%' }}>
                  <span className="award__icon">
                    <Grad />
                  </span>
                  <div>
                    <h3>{item.degree}</h3>
                    <p className="award__issuer">{item.school}</p>
                    <p>
                      {item.period} · {item.location}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}

            {achievements.map((item, i) => (
              <Reveal key={item.title} delay={(i + 2) * 60}>
                <article className="award" style={{ height: '100%' }}>
                  <span className="award__icon">
                    <Award />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="award__issuer">{item.issuer}</p>
                    <p>{item.note}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal style={{ marginTop: 40 }}>
            <div className="card">
              <span className="card__num">Languages</span>
              <div className="chip-row">
                {languages.map((lang) => (
                  <span className="chip" key={lang.name}>
                    {lang.name}: {lang.level}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTA
        title="Want the detail behind any of this?"
        body="Every engagement above has a case study covering the modules tested, the approach taken and what it changed."
        primary={{ to: '/projects', label: 'Read the case studies' }}
        secondary={{ to: '/contact', label: 'Get in touch' }}
      />
    </>
  )
}
