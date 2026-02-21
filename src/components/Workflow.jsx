import { motion } from 'framer-motion'

const steps = [
  {
    num: '01',
    label: 'Problem Framing',
    desc: 'Decompose the objective into tasks an agent system can own — defining tool needs, data sources, success criteria, and where human review gates belong.',
    icon: '◈',
  },
  {
    num: '02',
    label: 'Agent Architecture',
    desc: 'Design the multi-agent topology — orchestrator, specialist subagents, memory layers, and handoff logic. Choose the right framework: LangGraph, AutoGen, CrewAI, or OpenClaw.',
    icon: '⬡',
  },
  {
    num: '03',
    label: 'Tool & Skill Build',
    desc: 'Wire APIs, build custom AgentSkills and tool plugins, connect data pipelines. Every agent gets exactly the tools it needs — no more, scoped for safety and efficiency.',
    icon: '◇',
  },
  {
    num: '04',
    label: 'Orchestrate & Ship',
    desc: 'Deploy the multi-agent workflow, validate end-to-end with human-in-the-loop review, instrument observability, and hand off a system the team can run autonomously.',
    icon: '◎',
  },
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
      <div className="section-label">Process</div>
      <h2 className="section-title">How I build agentic systems</h2>

      <div className="workflow-pipeline">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            className="workflow-step"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="workflow-step-num">{step.num}</div>
            <div className="workflow-step-icon">{step.icon}</div>
            <h3 className="workflow-step-label">{step.label}</h3>
            <p className="workflow-step-desc">{step.desc}</p>
            {i < steps.length - 1 && (
              <div className="workflow-connector" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
