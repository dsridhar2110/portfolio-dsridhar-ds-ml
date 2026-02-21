import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { GITHUB_USERNAME, REPOS_EXCLUDE } from '../config'

function formatName(name) {
  return name
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export default function Projects() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`)
      .then((res) => res.json())
      .then((data) => {
        if (data.message) {
          setError(data.message)
          setRepos([])
        } else {
          const filtered = data.filter(
            (r) => !r.fork && !REPOS_EXCLUDE.includes(r.name)
          )
          setRepos(filtered)
        }
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <section id="projects" className="section projects">
        <h2 className="section-title">Projects</h2>
        <p className="projects-loading">Loading projects from GitHub…</p>
      </section>
    )
  }

  if (error) {
    return (
      <section id="projects" className="section projects">
        <h2 className="section-title">Projects</h2>
        <p className="projects-error">Could not load projects: {error}</p>
      </section>
    )
  }

  return (
    <motion.section
      id="projects"
      className="section projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="section-title">Projects</h2>
      <p className="section-desc">Public repos from GitHub — new ones show up here automatically.</p>
      <div className="projects-grid">
        {repos.map((repo, i) => (
          <motion.a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
          >
            <h3>{formatName(repo.name)}</h3>
            <p className="project-desc">
              {repo.description || 'No description'}
            </p>
            <div className="project-meta">
              <span className="project-lang">{repo.language || '—'}</span>
              <span className="project-stars">★ {repo.stargazers_count}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </motion.section>
  )
}
