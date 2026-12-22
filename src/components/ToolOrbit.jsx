import { getToolLogo } from '../data/toolLogos'

/**
 * Hero visual: tool logos revolving on two concentric orbits.
 *
 * Each node is placed by angle and radius, then counter-rotated twice so the
 * logo itself stays upright while its orbit turns: once against the ring's
 * animation, once against its own placement angle. Motion is pure CSS, so the
 * global prefers-reduced-motion rule parks it as a static diagram.
 */

const inner = ['Selenium', 'Postman', 'Appium', 'Jira', 'Pytest']
const outer = ['Cypress', 'WebdriverIO', 'TypeScript', 'K6', 'Swagger', 'PostgreSQL', 'GitHub Actions', 'Mocha']

function Node({ name, angle, radius, size }) {
  const logo = getToolLogo(name)
  if (!logo) return null

  return (
    <span className="orbit__node" style={{ '--a': `${angle}deg`, '--r': radius, '--size': size }}>
      <span className="orbit__spin">
        <span className="orbit__chip" title={name}>
          <svg viewBox="0 0 24 24" width="55%" height="55%" style={{ color: logo.hex }}>
            <path d={logo.path} fill="currentColor" />
          </svg>
        </span>
      </span>
    </span>
  )
}

export default function ToolOrbit() {
  return (
    <div className="orbit" aria-hidden="true">
      <span className="orbit__ring orbit__ring--inner" />
      <span className="orbit__ring orbit__ring--outer" />

      <span className="orbit__core">
        <span className="orbit__core-label">QA</span>
      </span>

      <span className="orbit__track orbit__track--inner">
        {inner.map((name, i) => (
          <Node
            key={name}
            name={name}
            angle={(360 / inner.length) * i}
            radius="var(--r-inner)"
            size="42px"
          />
        ))}
      </span>

      <span className="orbit__track orbit__track--outer">
        {outer.map((name, i) => (
          <Node
            key={name}
            name={name}
            angle={(360 / outer.length) * i}
            radius="var(--r-outer)"
            size="48px"
          />
        ))}
      </span>
    </div>
  )
}
