import { motion } from 'framer-motion'

export default function About() {
  return (
    <motion.section
      id="about"
      className="section about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="section-title">About me</h2>
      <div className="about-content">
        <p>
          I am a Data Scientist with a strong foundation in applied machine learning and advanced analytics. I work across Python (pandas, NumPy, scikit-learn, XGBoost), SQL, and PySpark to design end-to-end data solutions — from data extraction and feature engineering to model development, validation, and deployment-ready pipelines.
        </p>
        <p>
          My experience spans predictive modelling, recommender systems, NLP workflows, and time-series forecasting, with a focus on robust evaluation, cross-validation, and performance optimisation. Alongside modelling, I leverage advanced SQL analytics and business intelligence tools to translate technical outputs into clear, decision-ready dashboards that align with stakeholder and organisational goals.
        </p>
        <p>
          I am particularly interested in roles where data science meets real-world impact — combining statistical rigour, scalable data processing, and effective communication to drive measurable outcomes.
        </p>
      </div>
    </motion.section>
  )
}
