import { useCallback, useEffect, useMemo, useState } from 'react'
import { RouterContext, useRouter } from './routerContext'

/**
 * Minimal hash-based router.
 * Hash routing keeps the site deployable to any static host (GitHub Pages,
 * Netlify drop, a plain folder) with no rewrite rules and no backend.
 */

const parse = () => {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [path, anchor = ''] = raw.split('#')
  return { path: path || '/', hash: anchor }
}

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(parse)

  useEffect(() => {
    const onChange = () => setRoute(parse())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  // Scroll handling: jump to top on page change, or to the anchor when present.
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (route.hash) {
      const el = document.getElementById(route.hash)
      if (el) {
        el.scrollIntoView({ behavior: motion ? 'auto' : 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route.path, route.hash])

  const navigate = useCallback((to) => {
    const target = to.startsWith('#') ? to : `#${to}`
    if (window.location.hash === target) {
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    } else {
      window.location.hash = target
    }
  }, [])

  const value = useMemo(() => ({ ...route, navigate }), [route, navigate])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function Link({ to, children, className, onClick, ...rest }) {
  const { navigate } = useRouter()
  const handle = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    navigate(to)
    onClick?.(event)
  }
  return (
    <a href={`#${to}`} className={className} onClick={handle} {...rest}>
      {children}
    </a>
  )
}
