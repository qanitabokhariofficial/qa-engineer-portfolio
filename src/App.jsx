import { useEffect } from 'react'
import { useRouter } from './routerContext'
import Nav from './components/Nav'
import ScrollProgress from './components/ScrollProgress'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Projects from './pages/Projects'
import CaseStudy from './pages/CaseStudy'
import Skills from './pages/Skills'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { profile } from './data/profile'
import { getProject } from './data/projects'

const titles = {
  '/': `${profile.name} | ${profile.title}`,
  '/about': `About | ${profile.name}`,
  '/services': `Services | ${profile.name}`,
  '/projects': `Projects & Case Studies | ${profile.name}`,
  '/skills': `Skills & Technologies | ${profile.name}`,
  '/contact': `Contact | ${profile.name}`,
}

function resolve(path) {
  if (path.startsWith('/projects/')) {
    const slug = path.slice('/projects/'.length).replace(/\/$/, '')
    const project = getProject(slug)
    return {
      element: <CaseStudy slug={slug} />,
      title: project ? `${project.name} | ${profile.name}` : `Not found | ${profile.name}`,
    }
  }
  switch (path) {
    case '/':
      return { element: <Home />, title: titles['/'] }
    case '/about':
      return { element: <About />, title: titles['/about'] }
    case '/services':
      return { element: <Services />, title: titles['/services'] }
    case '/projects':
      return { element: <Projects />, title: titles['/projects'] }
    case '/skills':
      return { element: <Skills />, title: titles['/skills'] }
    case '/contact':
      return { element: <Contact />, title: titles['/contact'] }
    default:
      return { element: <NotFound />, title: `Not found | ${profile.name}` }
  }
}

export default function App() {
  const { path } = useRouter()
  const { element, title } = resolve(path)

  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id="main">{element}</main>
      <Footer />
    </div>
  )
}
