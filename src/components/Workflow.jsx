import { motion } from 'framer-motion'

const steps = [
  { label: 'Data wrangling', emoji: '🧹' },
  { label: 'Modelling', emoji: '🧠' },
  { label: 'Evaluation', emoji: '📊' },
  { label: 'Storytelling & dashboards', emoji: '📈' },
]

export default function Workflow() {
  return (
    <motion.section
      id="workflow"
      className="section workflow"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="section-title">How I work</h2>
      <div className="workflow-steps">
        {steps.map((step, i) => (
          <motion.div
            key={step.label}
            className="workflow-step"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <span className="workflow-emoji">{step.emoji}</span>
            <span className="workflow-label">{step.label}</span>
            {i < steps.length - 1 && <span className="workflow-arrow">→</span>}
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
