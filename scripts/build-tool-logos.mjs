/**
 * Generates src/data/toolLogos.js from the simple-icons package.
 *
 * Only the icons the site actually shows are copied in, so the bundle stays
 * small and the page makes no network request for logos. Re-run with:
 *   node scripts/build-tool-logos.mjs
 *
 * Logos are trademarks of their respective owners and are used here only to
 * identify the tools worked with.
 */
import { writeFileSync } from 'node:fs'
import * as icons from 'simple-icons'

// Tool name as shown on the site -> simple-icons title
const map = {
  Selenium: 'Selenium',
  Cypress: 'Cypress',
  Pytest: 'Pytest',
  TypeScript: 'TypeScript',
  Java: 'OpenJDK',
  Postman: 'Postman',
  Swagger: 'Swagger',
  K6: 'K6',
  'OWASP ZAP': 'OWASP',
  GCP: 'Google Cloud',
  Bitbucket: 'Bitbucket',
  SonarQube: 'SonarQube Server',
  'GitHub Actions': 'GitHub Actions',
  Jira: 'Jira',
  TestRail: 'TestRail',
  PostgreSQL: 'PostgreSQL',
  MongoDB: 'MongoDB',
  DBeaver: 'DBeaver',
  'Android Studio': 'Android Studio',
  Xcode: 'Xcode',
  Appium: 'Appium',
  Mocha: 'Mocha',
  WebdriverIO: 'WebdriverIO',
  Cucumber: 'Cucumber',
  Git: 'Git',
  Python: 'Python',
  JavaScript: 'JavaScript',
}

const byTitle = new Map(
  Object.values(icons)
    .filter((icon) => icon && icon.title && icon.path)
    .map((icon) => [icon.title.toLowerCase(), icon]),
)

const out = {}
const missing = []
for (const [name, title] of Object.entries(map)) {
  const icon = byTitle.get(title.toLowerCase())
  if (!icon) { missing.push(name); continue }
  out[name] = { path: icon.path, hex: `#${icon.hex}` }
}

const body = `// GENERATED FILE - do not edit by hand.
// Run \`node scripts/build-tool-logos.mjs\` to regenerate.
//
// Brand logos below are trademarks of their respective owners and appear only
// to identify the tools used. Paths come from simple-icons (CC0), inlined so
// the site requests no icons at runtime.

export const toolLogos = ${JSON.stringify(out, null, 2)}

export const getToolLogo = (name) => toolLogos[name]
`

writeFileSync('src/data/toolLogos.js', body)
console.log(`wrote ${Object.keys(out).length} logos` + (missing.length ? `, missing: ${missing.join(', ')}` : ''))
