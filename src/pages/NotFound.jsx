import { Link } from '../router'
import { ArrowRight } from '../components/Icons'

export default function NotFound() {
  return (
    <section className="shell not-found">
      <p className="eyebrow" style={{ justifyContent: 'center' }}>404</p>
      <h1>This page doesn’t exist.</h1>
      <p className="lede" style={{ margin: '18px auto 0' }}>
        The link may be out of date. Everything on the site is reachable from the homepage.
      </p>
      <Link to="/" className="btn btn--primary">
        Back to home <ArrowRight />
      </Link>
    </section>
  )
}
