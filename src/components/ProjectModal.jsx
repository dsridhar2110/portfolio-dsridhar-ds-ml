import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { caseStudies } from '../projectCaseStudies'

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

const sections = [
  { key: 'summary', icon: '◈', label: 'Overview' },
  { key: 'problem', icon: '⟁', label: 'Problem Statement' },
  { key: 'methodology', icon: '⬡', label: 'Methodology' },
  { key: 'results', icon: '◎', label: 'Results' },
  { key: 'valueAdd', icon: '◇', label: 'Value & Impact' },
]

export default function ProjectModal({ repo, onClose }) {
  const cs = caseStudies[repo?.name]
  const hasCaseStudy = !!cs

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!repo) return null

  const langColor = getLangColor(repo.language)

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Window chrome */}
          <div className="modal-chrome">
            <div className="chrome-dots">
              <button className="chrome-dot chrome-dot-red" onClick={onClose} title="Close" />
              <span className="chrome-dot chrome-dot-yellow" />
              <span className="chrome-dot chrome-dot-green" />
            </div>
            <span className="chrome-title">case-study.md</span>
            <span className="chrome-spacer" />
          </div>

          {/* Header band */}
          <div className="modal-header" style={{ '--lang-color': langColor }}>
            <div className="modal-header-bg" />
            <div className="modal-header-content">
              <div className="modal-lang-badge" style={{ background: langColor + '22', color: langColor, border: `1px solid ${langColor}44` }}>
                {repo.language || 'Code'}
              </div>
              <h2 className="modal-title">{formatName(repo.name)}</h2>
              <p className="modal-subtitle">{repo.description || 'No description provided.'}</p>
              <div className="modal-meta">
                <span className="modal-meta-item">★ {repo.stargazers_count} stars</span>
                {repo.language && <span className="modal-meta-sep">·</span>}
                {repo.language && <span className="modal-meta-item">{repo.language}</span>}
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="modal-body">
            {hasCaseStudy ? (
              <>
                {sections.map(({ key, icon, label }) =>
                  cs[key] ? (
                    <div key={key} className="modal-section">
                      <div className="modal-section-label">
                        <span className="modal-section-icon">{icon}</span>
                        {label}
                      </div>
                      <p className="modal-section-text">{cs[key]}</p>
                    </div>
                  ) : null
                )}
                {cs.tags?.length > 0 && (
                  <div className="modal-tags">
                    {cs.tags.map((tag) => (
                      <span key={tag} className="modal-tag">{tag}</span>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="modal-coming-soon">
                <div className="modal-cs-icon">◈</div>
                <p className="modal-cs-title">Case study in progress</p>
                <p className="modal-cs-sub">
                  Add project details to <code>src/projectCaseStudies.js</code> using the repo name <code>{repo.name}</code> as the key.
                </p>
              </div>
            )}

            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-github-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              View on GitHub
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" />
              </svg>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
