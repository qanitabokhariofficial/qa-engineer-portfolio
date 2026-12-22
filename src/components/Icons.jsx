// Small inline icon set — no icon library, no network requests.

const base = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const ArrowRight = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const ArrowLeft = (p) => (
  <svg {...base} {...p}>
    <path d="M19 12H5M11 18l-6-6 6-6" />
  </svg>
)

export const Check = (p) => (
  <svg {...base} {...p}>
    <path d="M4 12.5 9 17.5 20 6.5" />
  </svg>
)

export const Mail = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
)

export const Phone = (p) => (
  <svg {...base} {...p}>
    <path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 5.2 2 2 0 0 1 5.5 3h1Z" />
  </svg>
)

export const Pin = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
)

export const LinkedIn = (p) => (
  <svg {...base} {...p} strokeWidth="0" fill="currentColor">
    <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.2c0-1.24-.02-2.84-1.9-2.84-1.9 0-2.2 1.35-2.2 2.75V21h-4V9.5Z" />
  </svg>
)

export const GitHub = (p) => (
  <svg {...base} {...p} strokeWidth="0" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.38.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </svg>
)

export const Upwork = (p) => (
  <svg {...base} {...p} strokeWidth="0" fill="currentColor">
    <path d="M18.6 7.2c-2.1 0-3.7 1.36-4.37 3.57-1.03-1.54-1.8-3.4-2.26-4.97H9.6v6.02c0 1.2-.97 2.17-2.17 2.17a2.17 2.17 0 0 1-2.17-2.17V5.8H2.9v6.02a4.54 4.54 0 0 0 4.53 4.56c2.5 0 4.53-2.05 4.53-4.56v-1c.43.9.96 1.82 1.6 2.63l-1.37 6.45h2.42l.99-4.67c.87.55 1.86.9 3 .9 2.44 0 4.42-2 4.42-4.49 0-2.5-1.98-4.45-4.42-4.45Zm0 6.64c-.86 0-1.72-.37-2.41-.97l.23-.92v-.02c.17-.96.68-2.57 2.18-2.57 1.13 0 2.05.92 2.05 2.05a2.06 2.06 0 0 1-2.05 2.43Z" />
  </svg>
)

export const Download = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3v12M7.5 11 12 15.5 16.5 11M4 20h16" />
  </svg>
)

export const Award = (p) => (
  <svg {...base} {...p} width="20" height="20">
    <circle cx="12" cy="9" r="5.5" />
    <path d="M8.5 13.8 7 21.5l5-2.5 5 2.5-1.5-7.7" />
  </svg>
)

export const Grad = (p) => (
  <svg {...base} {...p} width="20" height="20">
    <path d="m12 4 9 4.5-9 4.5-9-4.5L12 4Z" />
    <path d="M6.5 10.8V15c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-4.2M20 9v5" />
  </svg>
)
