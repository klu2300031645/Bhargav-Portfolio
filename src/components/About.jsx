import { motion } from 'framer-motion'
import { ArrowUpRight, GraduationCap, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { portfolio } from '../data/portfolioData.js'

function About() {
  return (
    <section className="section section-anchor" id="about">
      <div className="container">
        <SectionHeading eyebrow="A little about me" title="Curious by nature. Builder by choice." />
        <div className="about-layout">
          <motion.div className="about-copy glass-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}>
            <span className="card-kicker"><Sparkles size={16} /> My perspective</span>
            <p>{portfolio.about}</p>
            <p className="about-goal">I&apos;m looking to grow through meaningful work, collaborative teams and projects that turn thoughtful ideas into useful products.</p>
            <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight size={16} /></a>
          </motion.div>
          <motion.div className="about-highlight glass-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: 0.1 }}>
            <div className="highlight-icon"><GraduationCap size={22} /></div>
            <span className="eyebrow">Currently studying</span>
            <h3>Computer Science &amp; Engineering</h3>
            <p>KL University · Vijayawada</p>
            <div className="education-stats">
              <div><strong>8.31</strong><span>CGPA</span></div>
              <div><strong>2027</strong><span>Graduation</span></div>
            </div>
            <div className="interests">
              <span>Full-stack development</span><span>Artificial intelligence</span><span>Machine learning</span><span>Data engineering</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
