import { motion } from 'framer-motion'
import { BrainCircuit, Code2, Database, PanelsTopLeft, Server, Wrench } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { portfolio } from '../data/portfolioData.js'

const icons = { code: Code2, panels: PanelsTopLeft, server: Server, database: Database, brain: BrainCircuit, wrench: Wrench }

function Skills() {
  return (
    <section className="section section-muted section-anchor" id="skills">
      <div className="container">
        <SectionHeading eyebrow="What I work with" title="My toolkit" description="A growing set of tools and technologies I use to explore, build and learn." centered />
        <div className="skills-grid">
          {portfolio.skills.map(({ category, icon, items }, index) => {
            const Icon = icons[icon]
            return (
              <motion.article
                className="skill-card glass-card"
                key={category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -5 }}
              >
                <div className="skill-icon"><Icon size={19} /></div>
                <h3>{category}</h3>
                <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
