import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { portfolio } from '../data/portfolioData.js'

function Education() {
  return (
    <section className="section section-muted section-anchor" id="education">
      <div className="container">
        <SectionHeading eyebrow="Academic journey" title="Education" description="The foundation behind my interest in technology and problem solving." />
        <div className="education-timeline">
          {portfolio.education.map((item, index) => (
            <motion.article className="education-item glass-card" key={item.institution} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }}>
              <span className="education-icon"><GraduationCap size={19} /></span>
              <div className="education-item-main">
                <span className="eyebrow">{item.period}</span>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
              </div>
              <span className="education-result">{item.result}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
