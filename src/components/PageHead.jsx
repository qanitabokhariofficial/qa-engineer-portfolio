import Reveal from './Reveal'

export default function PageHead({ index, eyebrow, title, lede, children }) {
  return (
    <header className="page-head">
      <div className="shell page-head__inner">
        <Reveal>
          {index && <div className="page-head__index">{index}</div>}
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {lede && <p className="lede">{lede}</p>}
          {children}
        </Reveal>
      </div>
    </header>
  )
}
