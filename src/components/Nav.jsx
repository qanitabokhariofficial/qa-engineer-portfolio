import { useEffect, useState } from 'react'
import { Link } from '../router'
import { useRouter } from '../routerContext'
import { navItems } from '../data/nav'
import { profile } from '../data/profile'
import { ArrowRight } from './Icons'

const initials = profile.name
  .split(' ')
  .map((part) => part[0])
  .join('')

export default function Nav() {
  const { path } = useRouter()
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const isActive = (to) => (to === '/' ? path === '/' : path.startsWith(to))

  return (
    <nav className={`nav ${stuck || open ? 'is-stuck' : ''}`} aria-label="Primary">
      <div className="nav__inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label={`${profile.name} — home`}>
          <span className="brand__mark">{initials}</span>
          <span className="brand__text">
            <strong style={{ fontWeight: 500 }}>{profile.name}</strong>
            <span className="brand__role">QA Engineer</span>
          </span>
        </Link>

        <div className="nav__links">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav__link ${isActive(item.to) ? 'is-active' : ''}`}
              aria-current={isActive(item.to) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="btn btn--primary btn--sm nav__cta">
            Hire me <ArrowRight width="14" height="14" />
          </Link>
        </div>

        <button
          type="button"
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
        </button>
      </div>

      {open && (
        <div className="nav__drawer" id="mobile-menu">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={isActive(item.to) ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {item.label} <span>{item.index}</span>
            </Link>
          ))}
          <Link to="/contact" className="btn btn--primary" onClick={() => setOpen(false)}>
            Hire me <ArrowRight width="14" height="14" />
          </Link>
        </div>
      )}
    </nav>
  )
}
