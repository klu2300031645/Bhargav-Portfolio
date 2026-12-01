import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { portfolio } from '../data/portfolioData.js'

function Certifications() {
  return (
    <section className="section section-anchor" id="certifications">
      <div className="container">
        <SectionHeading eyebrow="Credentials" title="Certifications" description="Continuing to build a strong foundation across cloud and development." />
        <div className="cert-grid">
          {portfolio.certifications.map((certificate, index) => (
            <motion.article className="cert-card glass-card" key={certificate.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }}>
              <div className="cert-art"><img src={certificate.image} alt={`${certificate.name} certificate placeholder`} /><span className="cert-icon"><BadgeCheck size={23} /></span></div>
              <div className="cert-info">
                <span className="eyebrow">{certificate.issuer}{certificate.code ? ` · ${certificate.code}` : ''}</span>
                <h3>{certificate.name}</h3>
                {certificate.verificationUrl ? (
                  <a className="text-link" href={certificate.verificationUrl} target="_blank" rel="noreferrer">Verify credential <ArrowUpRight size={15} /></a>
                ) : <span className="verification-pending">Verification link not provided</span>}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
