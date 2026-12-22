import Reveal from './Reveal'

export default function SectionHead({ eyebrow, title, lede, children }) {
  return (
    <Reveal className="section-head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {lede && <p className="lede" style={{ marginTop: 18 }}>{lede}</p>}
      {children}
    </Reveal>
  )
}
