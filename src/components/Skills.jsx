import { motion } from 'framer-motion'

const languages = ['Python', 'SQL', 'JavaScript', 'Vue', 'R']
const tools = ['Git', 'Spark (PySpark)', 'Jupyter', 'Tableau', 'Power BI', 'Docker', 'Vite', 'React']
const mlLibraries = [
  'scikit-learn',
  'TensorFlow / Keras',
  'PyTorch',
  'Surprise',
  'gensim',
  'pandas',
  'NumPy',
  'XGBoost',
  'Hugging Face',
  'LangChain',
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
      <h2 className="section-title">Skills & tools</h2>
      <div className="skills-grid">
        <motion.div
          className="skill-card"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <h3>Languages</h3>
          <ul>{languages.map((l) => <li key={l}>{l}</li>)}</ul>
        </motion.div>
        <motion.div
          className="skill-card"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3>Tools & platforms</h3>
          <ul>{tools.map((t) => <li key={t}>{t}</li>)}</ul>
        </motion.div>
        <motion.div
          className="skill-card skill-card-ml"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3>ML & data libraries</h3>
          <p className="skill-note">Libraries I use and keep up with — including up-and-coming ones.</p>
          <ul>{mlLibraries.map((m) => <li key={m}>{m}</li>)}</ul>
        </motion.div>
      </div>
    </motion.section>
  )
}
