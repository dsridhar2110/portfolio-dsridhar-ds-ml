import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Workflow from './components/Workflow'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Footer from './components/Footer'
import './App.css'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#workflow', label: 'Process' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
]

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const ids = ['projects', 'skills', 'workflow', 'about']
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActive(id)
          return
        }
      }
      setActive('')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="app">
      <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
        <nav className="nav">
          <a href="#" className="nav-logo">
            DS<span className="nav-logo-dot">.</span>
          </a>
          <div className="nav-links">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className={`nav-link${active === href.slice(1) ? ' nav-link--active' : ''}`}
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="https://linkedin.com/in/deekshita-sridhar"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta"
          >
            Connect
          </a>
        </nav>
      </header>

      <main>
        <Hero />
        <About />
        <Workflow />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}

export default App
