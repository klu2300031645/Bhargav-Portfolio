import { ArrowUpRight } from 'lucide-react'
import { navigation, portfolio } from '../data/portfolioData.js'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">B<span>.</span></span><span>{portfolio.shortName}</span></a>
        <p>Designed with curiosity and built with care.</p>
        <div className="footer-links">
          {navigation.filter(([, id]) => ['about', 'projects', 'contact'].includes(id)).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          <a href={`mailto:${portfolio.email}`}>Email <ArrowUpRight size={13} /></a>
        </div>
        <span className="footer-copy">© {currentYear} {portfolio.name}</span>
      </div>
    </footer>
  )
}

export default Footer
