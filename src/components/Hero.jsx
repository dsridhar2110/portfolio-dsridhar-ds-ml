import { motion } from 'framer-motion'

const taglineItems = ['Python', 'SQL', 'Machine Learning', 'BI', 'Forecasting']

export default function Hero() {
  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h1
        className="hero-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        Deekshita Sridhar
      </motion.h1>

      <motion.p
        className="hero-headline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Data Scientist & Data Analyst
      </motion.p>

      <motion.p
        className="hero-subheading"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
      >
        Translating complex datasets into predictive insight and actionable strategy — through machine learning, SQL analytics, and compelling data storytelling.
      </motion.p>

      <motion.div
        className="hero-tagline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {taglineItems.map((item, i) => (
          <span key={item} className="hero-tagline-item">
            {item}
          </span>
        ))}
      </motion.div>
    </motion.section>
  )
}
