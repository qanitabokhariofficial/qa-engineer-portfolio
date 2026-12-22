import { useEffect, useRef, useState } from 'react'

/**
 * Accessible listbox used in place of a native <select>, so the closed
 * control and the open list can both be styled to match the form.
 *
 * Implements the WAI-ARIA listbox pattern: Enter/Space/Arrow opens,
 * Up/Down/Home/End move the active option, Enter or Space selects,
 * Escape closes, Tab or an outside click dismisses. A hidden native
 * input keeps the value available to anything reading the form.
 */
export default function Select({ id, labelledBy, value, options, onChange, name }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(() => Math.max(0, options.indexOf(value)))
  const rootRef = useRef(null)
  const buttonRef = useRef(null)
  const listRef = useRef(null)

  // Dismiss on an outside click.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open])

  // Keep the active option in view while arrowing through a long list.
  useEffect(() => {
    if (!open) return
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const openList = (index = options.indexOf(value)) => {
    setActive(Math.max(0, index))
    setOpen(true)
  }

  const choose = (index) => {
    onChange(options[index])
    setOpen(false)
    buttonRef.current?.focus()
  }

  const onKeyDown = (event) => {
    const { key } = event

    if (!open) {
      if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter' || key === ' ') {
        event.preventDefault()
        openList()
      }
      return
    }

    if (key === 'Escape' || key === 'Tab') {
      setOpen(false)
      if (key === 'Escape') buttonRef.current?.focus()
      return
    }
    if (key === 'Enter' || key === ' ') {
      event.preventDefault()
      choose(active)
      return
    }
    if (key === 'ArrowDown') {
      event.preventDefault()
      setActive((i) => (i + 1) % options.length)
      return
    }
    if (key === 'ArrowUp') {
      event.preventDefault()
      setActive((i) => (i - 1 + options.length) % options.length)
      return
    }
    if (key === 'Home') {
      event.preventDefault()
      setActive(0)
      return
    }
    if (key === 'End') {
      event.preventDefault()
      setActive(options.length - 1)
      return
    }
    // Type-ahead: jump to the next option starting with the typed letter.
    if (key.length === 1 && /\S/.test(key)) {
      const letter = key.toLowerCase()
      const from = active + 1
      const order = [...options.slice(from), ...options.slice(0, from)]
      const hit = order.find((option) => option.toLowerCase().startsWith(letter))
      if (hit) setActive(options.indexOf(hit))
    }
  }

  const listId = `${id}-list`

  return (
    <div className={`select ${open ? 'is-open' : ''}`} ref={rootRef}>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        id={id}
        ref={buttonRef}
        className="select__button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-labelledby={`${labelledBy} ${id}`}
        aria-activedescendant={open ? `${id}-option-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span className="select__value">{value}</span>
        <svg className="select__caret" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <ul
          className="select__list"
          id={listId}
          role="listbox"
          ref={listRef}
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={option === value}
              data-active={index === active}
              className={`select__option ${option === value ? 'is-selected' : ''}`}
              onMouseEnter={() => setActive(index)}
              onClick={() => choose(index)}
            >
              <span>{option}</span>
              {option === value && (
                <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
