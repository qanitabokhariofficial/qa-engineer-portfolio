import { getToolLogo } from '../data/toolLogos'

/**
 * A tool in the toolkit grid. Shows the tool's own logo where one is
 * available, and falls back to the two-letter monogram otherwise, so a
 * tool without a published mark still looks deliberate.
 */
export default function ToolTile({ name, mark }) {
  const logo = getToolLogo(name)

  return (
    <div className="tool-tile" title={name}>
      <b className={logo ? 'tool-tile__mark tool-tile__mark--logo' : 'tool-tile__mark'} aria-hidden="true">
        {logo ? (
          <svg viewBox="0 0 24 24" width="17" height="17" style={{ color: logo.hex }}>
            <path d={logo.path} fill="currentColor" />
          </svg>
        ) : (
          mark
        )}
      </b>
      <span>{name}</span>
    </div>
  )
}
