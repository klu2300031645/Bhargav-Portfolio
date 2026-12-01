import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowUpRight, CheckCircle2, Mail, Phone } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { portfolio } from '../data/portfolioData.js'
import SocialIcon from './SocialIcon.jsx'

function Contact() {
  const [status, setStatus] = useState({ type: '', message: '' })
  const [sending, setSending] = useState(false)
  const emailConfigured = Object.values(portfolio.emailService).every(Boolean)

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus({ type: '', message: '' })
    if (!emailConfigured) {
      setStatus({ type: 'error', message: `The contact form is not configured yet. Please email ${portfolio.email} directly.` })
      return
    }
    setSending(true)
    const formData = new FormData(event.currentTarget)
    try {
      await emailjs.send(
        portfolio.emailService.serviceId,
        portfolio.emailService.templateId,
        {
          from_name: formData.get('name'),
          reply_to: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
        },
        { publicKey: portfolio.emailService.publicKey },
      )
      event.currentTarget.reset()
      setStatus({ type: 'success', message: 'Thanks for reaching out. Your message has been sent.' })
    } catch (error) {
      console.error('Contact form submission failed:', error)
      setStatus({ type: 'error', message: 'Your message could not be sent. Please try again or email me directly.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section section-muted section-anchor contact-section" id="contact">
      <div className="container">
        <SectionHeading eyebrow="Say hello" title="Let’s make something meaningful." description="Have an opportunity, a question or an idea? I’d be glad to hear from you." />
        <div className="contact-layout">
          <div className="contact-details">
            <a className="contact-detail glass-card" href={`mailto:${portfolio.email}`}><span className="contact-detail-icon"><Mail size={18} /></span><span><small>Email me</small><strong>{portfolio.email}</strong></span><ArrowUpRight size={16} /></a>
            <a className="contact-detail glass-card" href={`tel:${portfolio.phone.replaceAll('-', '')}`}><span className="contact-detail-icon"><Phone size={18} /></span><span><small>Call me</small><strong>{portfolio.phone}</strong></span><ArrowUpRight size={16} /></a>
            <div className="contact-social-row">
              {portfolio.social.linkedin && <a className="social-link" href={portfolio.social.linkedin} target="_blank" rel="noreferrer"><SocialIcon network="linkedin" size={17} /> LinkedIn</a>}
              {portfolio.social.github && <a className="social-link" href={portfolio.social.github} target="_blank" rel="noreferrer"><SocialIcon network="github" size={17} /> GitHub</a>}
            </div>
          </div>
          <form className="contact-form glass-card" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Your name<input name="name" type="text" autoComplete="name" placeholder="Jane Smith" required maxLength={100} /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" placeholder="jane@example.com" required maxLength={254} /></label>
            </div>
            <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" required maxLength={150} /></label>
            <label>Message<textarea name="message" rows="5" placeholder="Tell me a little about it..." required minLength={10} maxLength={3000} /></label>
            <div className="form-submit-row">
              <button className="button button-primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'} <ArrowUpRight size={16} /></button>
              {status.message && <p className={`form-status ${status.type}`} role="status">{status.type === 'success' && <CheckCircle2 size={16} />}{status.message}</p>}
            </div>
            {!emailConfigured && <p className="form-config-note">Email delivery is ready to configure. Direct email is always available above.</p>}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
