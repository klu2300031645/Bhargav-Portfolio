import { motion } from 'framer-motion'
import { BriefcaseBusiness } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { portfolio } from '../data/portfolioData.js'

function Experience() {
  return (
    <section className="section section-muted section-anchor" id="experience">
      <div className="container">
        <SectionHeading eyebrow="Where I have grown" title="Experience" description="Learning through hands-on exposure and real-world context." />
        <div className="timeline">
          {portfolio.experience.map((item, index) => (
            <motion.article className="timeline-item" key={item.organization} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }}>
              <span className="timeline-marker"><BriefcaseBusiness size={15} /></span>
              <div className="timeline-card glass-card">
                <div className="timeline-meta"><span className="eyebrow">{item.type}</span><span>{item.period}</span></div>
                <h3>{item.role}</h3>
                <p className="timeline-organization">{item.organization}</p>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
