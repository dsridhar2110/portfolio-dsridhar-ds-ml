import { motion } from 'framer-motion'
import { GITHUB_USERNAME } from '../config'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="footer-inner">
        <div className="footer-left">
          <span className="footer-logo">DS<span className="footer-logo-dot">.</span></span>
          <p className="footer-tagline">Data Scientist · ML Engineer · Storyteller</p>
        </div>

        <div className="footer-links">
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/deekshita-sridhar"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            LinkedIn
          </a>
          <a
            href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            All Repos
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {year} Deekshita Sridhar</span>
        <span className="footer-sep">·</span>
        <span>Built with React + Vite</span>
      </div>
    </motion.footer>
  )
}
