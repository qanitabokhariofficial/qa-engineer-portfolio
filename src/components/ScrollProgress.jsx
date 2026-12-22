import { useEffect, useRef } from 'react'

/**
 * Thin accent rail at the very top that tracks reading progress.
 * Writes straight to a CSS custom property inside rAF, so scrolling
 * never triggers a React render.
 */
export default function ScrollProgress() {
  const ref = useRef(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const node = ref.current
      if (!node) return
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0
      node.style.setProperty('--p', Math.min(1, Math.max(0, ratio)).toFixed(4))
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="progress" ref={ref} aria-hidden="true" />
}
