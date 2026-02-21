import { motion } from 'framer-motion'

const skillGroups = [
  {
    id: 'agentic',
    label: 'Agentic AI & Orchestration',
    icon: '◈',
    accent: '#6366f1',
    featured: true,
    skills: [
      'LangGraph',
      'LangChain',
      'AutoGen',
      'CrewAI',
      'OpenClaw',
      'AgentSkill Development',
      'Multi-Agent Orchestration',
      'Tool & Plugin Design',
      'RAG Pipelines',
      'Prompt Engineering',
    ],
  },
  {
    id: 'apis',
    label: 'LLM APIs & Platforms',
    icon: '⬡',
    accent: '#8b5cf6',
    skills: [
      'OpenAI API',
      'Anthropic (Claude)',
      'Hugging Face',
      'Ollama',
      'Google Gemini',
      'REST API Integration',
      'Webhook Design',
      'OAuth & Auth Flows',
    ],
  },
  {
    id: 'ml',
    label: 'ML & Data Engineering',
    icon: '◎',
    accent: '#06b6d4',
    skills: [
      'scikit-learn',
      'TensorFlow / Keras',
      'PyTorch',
      'XGBoost',
      'pandas · NumPy',
      'PySpark',
      'Surprise (RecSys)',
      'gensim · NLP',
      'Time-Series Forecasting',
    ],
  },
  {
    id: 'languages',
    label: 'Languages & Tools',
    icon: '◇',
    accent: '#10b981',
    skills: [
      'Python',
      'SQL',
      'JavaScript',
      'R',
      'Git',
      'Docker',
      'Jupyter',
      'Tableau',
      'Power BI',
      'React · Vite',
    ],
  },
]

export default function Skills() {
  return (
    <motion.section
      id="skills"
      className="section skills"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
    >
      <div className="section-label">Expertise</div>
      <h2 className="section-title">Skills & tools</h2>

      <div className="skills-grid skills-grid-2x2">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.id}
            className={`skill-card${group.featured ? ' skill-card-featured' : ''}`}
            style={{ '--card-accent': group.accent }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.08 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
          >
            <div className="skill-card-header">
              <span className="skill-card-icon" style={{ color: group.accent }}>{group.icon}</span>
              <h3 className="skill-card-title">{group.label}</h3>
            </div>
            <div className="skill-badges">
              {group.skills.map((skill, si) => (
                <motion.span
                  key={skill}
                  className="skill-badge"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: gi * 0.08 + si * 0.025 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
