import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Certifications from './components/Certifications.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Terminal from './components/Terminal.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import { portfolio } from './data/portfolioData.js'
import './styles/theme.css'
import './styles/global.css'

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem('bhargav-theme')
  return ['system', 'light', 'dark'].includes(savedTheme) ? savedTheme : 'system'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [systemTheme, setSystemTheme] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  )
  const [showTop, setShowTop] = useState(false)
  const resolvedTheme = theme === 'system' ? systemTheme : theme

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const updateSystemTheme = (event) => setSystemTheme(event.matches ? 'dark' : 'light')
    mediaQuery.addEventListener('change', updateSystemTheme)
    return () => mediaQuery.removeEventListener('change', updateSystemTheme)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme
    window.localStorage.setItem('bhargav-theme', theme)
  }, [resolvedTheme, theme])

  useEffect(() => {
    const updateScroll = () => setShowTop(window.scrollY > 560)
    window.addEventListener('scroll', updateScroll, { passive: true })
    updateScroll()
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return (
    <>
      <ScrollProgress />
      <Navbar theme={theme} onThemeChange={setTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Education />
        <Terminal />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>
        {showTop && (
          <motion.button
            className="back-to-top"
            type="button"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
      <span className="sr-only">{portfolio.name}</span>
    </>
  )
}

export default App
