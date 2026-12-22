import { Link } from '../router'
import { ArrowRight } from './Icons'
import Reveal from './Reveal'

export default function ProjectCard({ project, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <article className="project-card">
        <div className="project-card__top">
          <div className="project-card__meta">
            <strong>{project.domain}</strong>
            <span>{project.platform}</span>
            <span>{project.period}</span>
          </div>
          <h3>{project.name}</h3>
          <p className="project-card__blurb">{project.blurb}</p>
          <div className="chip-row" style={{ marginTop: 4 }}>
            {project.stack.map((tool) => (
              <span className="chip" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </div>

        {project.highlights?.length > 0 && (
          <div className="project-card__stats">
            {project.highlights.map((item) => (
              <div className="project-card__stat" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="project-card__foot">
          <span className="mono-label">{project.role}</span>
          <Link to={`/projects/${project.slug}`} className="link-arrow">
            Read case study <ArrowRight />
          </Link>
        </div>
      </article>
    </Reveal>
  )
}
