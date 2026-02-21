import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GITHUB_USERNAME, REPOS_EXCLUDE } from '../config'
import ProjectModal from './ProjectModal'

function formatName(name) {
  return name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

const langColors = {
  Python: '#3b82f6',
  JavaScript: '#f59e0b',
  TypeScript: '#6366f1',
  R: '#10b981',
  SQL: '#8b5cf6',
  Jupyter: '#f97316',
  HTML: '#ef4444',
  CSS: '#06b6d4',
}

function getLangColor(lang) {
  return langColors[lang] || '#6366f1'
}

export default function Projects() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`)
      .then((res) => res.json())
      .then((data) => {
        if (data.message) {
          setError(data.message)
          setRepos([])
        } else {
          const filtered = data.filter((r) => !r.fork && !REPOS_EXCLUDE.includes(r.name))
          setRepos(filtered)
        }
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <>
      <motion.section
        id="projects"
        className="section projects"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
      >
        <div className="section-label">Work</div>
        <h2 className="section-title">Projects</h2>
        <p className="section-desc">
          Click any card to read the full case study — problem, methodology, results, and impact.
        </p>

        {loading && (
          <div className="projects-loading">
            <div className="loading-dots">
              <span /><span /><span />
            </div>
            <p>Fetching repositories…</p>
          </div>
        )}

        {error && (
          <p className="projects-error">Could not load projects: {error}</p>
        )}

        {!loading && !error && (
          <div className="projects-grid">
            {repos.map((repo, i) => {
              const langColor = getLangColor(repo.language)
              return (
                <motion.div
                  key={repo.id}
                  className="project-card"
                  style={{ '--lang-color': langColor }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  onClick={() => setSelected(repo)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelected(repo)}
                >
                  <div className="project-card-top-bar" style={{ background: langColor }} />
                  <div className="project-card-body">
                    <h3 className="project-name">{formatName(repo.name)}</h3>
                    <p className="project-desc">
                      {repo.description || 'No description — click to view case study.'}
                    </p>
                    <div className="project-footer">
                      <div className="project-meta">
                        {repo.language && (
                          <span className="project-lang" style={{ color: langColor }}>
                            <span className="project-lang-dot" style={{ background: langColor }} />
                            {repo.language}
                          </span>
                        )}
                        <span className="project-stars">★ {repo.stargazers_count}</span>
                      </div>
                      <span className="project-cta">
                        Case study
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </motion.section>

      <AnimatePresence>
        {selected && (
          <ProjectModal repo={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
