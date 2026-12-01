import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Mail } from 'lucide-react'
import { portfolio } from '../data/portfolioData.js'
import ResumeButton from './ResumeButton.jsx'
import SocialIcon from './SocialIcon.jsx'

function Hero() {
  return (
    <section className="hero-section section-anchor" id="home">
      <div className="hero-grid container">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="availability"><span className="availability-dot" /> Computer Science undergraduate</div>
          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1>
            <span className="hero-name-line">Pulivarthi</span>
            <span className="hero-name-line">Basava Bhargav<span className="accent-dot">.</span></span>
          </h1>
          <p className="hero-title">{portfolio.title}</p>
          <p className="hero-summary">{portfolio.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore My Work <ArrowRight size={17} /></a>
            <ResumeButton />
            <a className="button button-quiet" href="#contact">Contact Me</a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            {portfolio.social.github ? (
              <a href={portfolio.social.github} aria-label="GitHub" target="_blank" rel="noreferrer"><SocialIcon network="github" size={18} /></a>
            ) : <span aria-label="GitHub profile not configured" title="Add your GitHub URL in portfolioData.js"><SocialIcon network="github" size={18} /></span>}
            {portfolio.social.linkedin ? (
              <a href={portfolio.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><SocialIcon network="linkedin" size={18} /></a>
            ) : <span aria-label="LinkedIn profile not configured" title="Add your LinkedIn URL in portfolioData.js"><SocialIcon network="linkedin" size={18} /></span>}
            <a href={`mailto:${portfolio.email}`} aria-label="Email"><Mail size={19} /></a>
          </div>
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-image-frame">
            <img src="/images/profile.jpg" alt="Pulivarthi Basava Bhargav" />
            <div className="hero-image-caption"><span className="caption-dot" /> Building thoughtful digital experiences</div>
          </div>
          <div className="floating-code code-card"><span>const</span> ideas = <b>build()</b></div>
          <div className="floating-code code-card-secondary"><span>✦</span> curious by default</div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={16} /></a>
      <div className="hero-glow" aria-hidden="true" />
    </section>
  )
}

export default Hero
