import { Link } from '../router'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { navItems } from '../data/nav'
import { ArrowRight } from './Icons'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <div className="footer__intro">
            <h3>Let’s talk about quality on your next release.</h3>
            <p>
              Available for senior QA, test automation and test architecture roles, and for
              consulting engagements. Based in {profile.location}, working remotely with teams
              worldwide.
            </p>
            <Link to="/contact" className="link-arrow" style={{ marginTop: 22, color: '#fff' }}>
              Start a conversation <ArrowRight />
            </Link>
          </div>

          <div className="footer__col">
            <h4>Navigate</h4>
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="footer__col">
            <h4>Case studies</h4>
            {projects.slice(0, 5).map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`}>
                {project.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer__bar">
          <span>
            © {year} {profile.name}. All rights reserved.
          </span>
          <span style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
            <a href={profile.upwork} target="_blank" rel="noreferrer noopener">
              Upwork
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
