import { motion } from 'framer-motion'
import { GITHUB_USERNAME } from '../config'

export default function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <a
        href={`https://github.com/${GITHUB_USERNAME}`}
        target="_blank"
        rel="noopener noreferrer"
        className="footer-link"
      >
        GitHub
      </a>
      <span className="footer-dot">·</span>
      <a
        href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
        target="_blank"
        rel="noopener noreferrer"
        className="footer-link"
      >
        All repositories
      </a>
      <p className="footer-credit">Deekshita Sridhar — Data Scientist / Data Analyst</p>
    </motion.footer>
  )
}
