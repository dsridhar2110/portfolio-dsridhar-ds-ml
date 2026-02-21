import { motion } from 'framer-motion'

const tags = [
  'Agentic AI',
  'Multi-Agent Orchestration',
  'LLM Pipelines',
  'OpenClaw · AgentSkills',
  'RAG & Tool Use',
  'ML Engineering',
]

const stagger = {
  animate: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
}

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Hero() {
  return (
    <section className="hero">
      {/* Layer 1 — dot grid */}
      <div className="hero-grid" aria-hidden="true" />

      {/* Layer 2 — orb top-right */}
      <div className="hero-orb hero-orb-1" aria-hidden="true" />

      {/* Layer 3 — orb bottom-left */}
      <div className="hero-orb hero-orb-2" aria-hidden="true" />

      {/* Layer 4 — corner accent brackets */}
      <div className="hero-bracket hero-bracket-tl" aria-hidden="true" />
      <div className="hero-bracket hero-bracket-br" aria-hidden="true" />

      {/* Layer 5 — macOS-style glass window */}
      <motion.div
        className="hero-window"
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Window chrome */}
        <div className="hero-chrome">
          <div className="chrome-dots">
            <span className="chrome-dot chrome-dot-red" />
            <span className="chrome-dot chrome-dot-yellow" />
            <span className="chrome-dot chrome-dot-green" />
          </div>
          <span className="chrome-title">agent-workspace.app — Deekshita Sridhar</span>
          <span className="chrome-spacer" />
        </div>

        {/* Content */}
        <motion.div className="hero-content" variants={stagger} initial="initial" animate="animate">
          <motion.div className="hero-badge" variants={fadeUp}>
            <span className="hero-badge-pulse" />
            Open to agentic & data science roles
          </motion.div>

          <motion.h1 className="hero-name" variants={fadeUp}>
            Deekshita<br />
            <span className="hero-name-last">Sridhar</span>
          </motion.h1>

          <motion.div className="hero-role" variants={fadeUp}>
            <span className="hero-role-chip">Data Scientist</span>
            <span className="hero-role-sep">×</span>
            <span className="hero-role-chip">Agentic AI Engineer</span>
          </motion.div>

          <motion.p className="hero-sub" variants={fadeUp}>
            I build systems where AI does the work — architecting multi-agent pipelines, wiring tools and APIs into autonomous workflows, and bridging classical ML with the next generation of agentic intelligence.
          </motion.p>

          <motion.div className="hero-tags" variants={fadeUp}>
            {tags.map((tag) => (
              <span key={tag} className="hero-tag">{tag}</span>
            ))}
          </motion.div>

          <motion.div className="hero-actions" variants={fadeUp}>
            <a href="#projects" className="btn btn-primary">
              View Work
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 7h10M7 2l5 5-5 5" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/deekshita-sridhar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              LinkedIn
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" />
              </svg>
            </a>
            <a href="https://github.com/dsridhar2110" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              GitHub
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" />
              </svg>
            </a>
          </motion.div>
        </motion.div>

        {/* Window status bar */}
        <div className="hero-statusbar">
          <span className="statusbar-dot" style={{ background: '#34d399' }} />
          <span className="statusbar-text">LangGraph</span>
          <span className="statusbar-sep">·</span>
          <span className="statusbar-text">OpenClaw</span>
          <span className="statusbar-sep">·</span>
          <span className="statusbar-text">Python 3.11</span>
          <span className="statusbar-spacer" />
          <span className="statusbar-text statusbar-dim">Agents: online</span>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <span className="hero-scroll-line" />
        <span className="hero-scroll-label">scroll</span>
      </motion.div>
    </section>
  )
}
