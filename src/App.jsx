import Hero from './components/Hero'
import About from './components/About'
import Workflow from './components/Workflow'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#workflow">Workflow</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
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
