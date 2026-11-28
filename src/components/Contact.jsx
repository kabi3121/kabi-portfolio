import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react'
import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const FORMSPREE_FORM_ID = 'YOUR_FORMSPREE_FORM_ID' // Replace with the ID from your Formspree form settings.

export default function Contact() {
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    if (FORMSPREE_FORM_ID === 'YOUR_FORMSPREE_FORM_ID') {
      setStatus({
        type: 'error',
        message: 'The contact form is not connected yet. Please use the email button below.',
      })
      return
    }

    setIsSubmitting(true)
    setStatus({ type: 'idle', message: '' })
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('Formspree rejected the message')
      form.reset()
      setStatus({ type: 'success', message: 'Thanks for reaching out! Your message has been sent.' })
    } catch {
      setStatus({
        type: 'error',
        message: 'Your message could not be sent. Please try again or email me directly.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const socialLinks = [
    { label: 'GitHub', href: portfolio.links.github, icon: Github },
    { label: 'LinkedIn', href: portfolio.links.linkedin, icon: Linkedin },
  ]

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHeading
          eyebrow="Say hello"
          title={portfolio.contact.heading}
          description={portfolio.contact.message}
        />
        <div className="contact-grid">
          <motion.div
            className="contact-aside"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="contact-email-card">
              <span className="contact-icon"><Mail size={19} aria-hidden="true" /></span>
              <span className="card-kicker">EMAIL ME AT</span>
              <a href={`mailto:${portfolio.email}`}>{portfolio.email}<ArrowUpRight size={14} /></a>
            </div>
            <div className="contact-socials">
              <span className="card-kicker">FIND ME ELSEWHERE</span>
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a href={href} target="_blank" rel="noreferrer" key={label}>
                  <Icon size={17} aria-hidden="true" /> {label} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
            <a className="button button-mailto" href={`mailto:${portfolio.email}?subject=Hello%20Kabilesh`}>
              <Mail size={16} aria-hidden="true" /> Email me directly
            </a>
            <p className="response-note"><span /> Usually replies within a few days</p>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <div className="form-heading">
              <h3>Send a message</h3>
              <span>I'll get back to you soon</span>
            </div>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Jane Smith" required minLength={2} maxLength={100} />
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="jane@example.com" required maxLength={254} />
            <label htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" rows="4" placeholder="Tell me a little about what’s on your mind..." required minLength={10} maxLength={3000} />
            <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send message'}
              {isSubmitting ? <span className="button-spinner" aria-hidden="true" /> : <Send size={15} aria-hidden="true" />}
            </button>
            {status.message && (
              <p className={`form-status form-status-${status.type}`} role="status">
                {status.type === 'success' && <CheckCircle2 size={16} aria-hidden="true" />}
                {status.message}
              </p>
            )}
          </motion.form>
        </div>

        <div className="resume-row">
          <span>Want the full story?</span>
          <button className="resume-button" type="button" disabled title="Add your PDF at public/resume.pdf to enable this button.">
            Download resume <span>Coming soon</span>
          </button>
        </div>
      </div>
    </section>
  )
}
