import { motion } from 'framer-motion'

const stats = [
  { value: 'Agentic', label: 'AI Paradigm' },
  { value: 'Multi', label: 'Agent Systems' },
  { value: 'End-to-End', label: 'Pipelines' },
  { value: 'ML + LLM', label: 'Dual Stack' },
]

export default function About() {
  return (
    <motion.section
      id="about"
      className="section about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
    >
      <div className="section-label">About</div>
      <h2 className="section-title">Not just a data scientist —<br /><span className="title-accent">an architect of intelligent systems.</span></h2>

      <div className="about-layout">
        <div className="about-stats">
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              className="about-stat"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <span className="about-stat-value">{value}</span>
              <span className="about-stat-label">{label}</span>
            </motion.div>
          ))}
        </div>

        <div className="about-text">
          <p>
            I sit at the intersection of <strong>classical data science</strong> and the emerging paradigm of <strong>agentic AI</strong>. I don't just build models — I build systems where models act. That means designing multi-agent pipelines where specialised agents plan, delegate, use tools, and hand off work to each other to take a project from raw brief to finished output with minimal human intervention.
          </p>
          <p>
            I architect and deploy agents on platforms like <strong>OpenClaw</strong> and cloud-hosted agent runtimes, wiring in APIs, building custom AgentSkills and tool plugins, and scaling skill sets across teams. I work comfortably at every layer: from the LLM prompt and memory design, through the orchestration logic (LangGraph, AutoGen, CrewAI), down to the data pipeline that feeds it.
          </p>
          <p>
            On the data science side, my foundation covers <strong>predictive modelling, NLP, time-series forecasting, and recommender systems</strong> — all built to production standards with rigorous evaluation and BI-ready outputs. I'm most interested in teams that think in systems: where agents, humans, and data work together as a single intelligent unit.
          </p>
        </div>
      </div>
    </motion.section>
  )
}
