import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, Github, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { portfolio } from '../data/portfolio'

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) return undefined
    const timer = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % portfolio.hero.roles.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [shouldReduceMotion])

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="availability-pill">
            <span className="availability-dot" />
            Open to learning opportunities
          </div>

          <p className="hero-greeting">Hello, I'm</p>
          <h1 id="hero-title">
            Kabilesh<span className="title-period">.</span>R
          </h1>
          <div className="hero-role" aria-live="polite">
            <span className="role-caret" aria-hidden="true" />
            {portfolio.hero.roles[roleIndex]}
          </div>
          <p className="hero-description">{portfolio.hero.intro}</p>

          <div className="hero-location">
            <MapPin size={15} aria-hidden="true" />
            <span>{portfolio.location}</span>
          </div>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              className="button button-secondary"
              href={portfolio.links.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} aria-hidden="true" /> GitHub
            </a>
          </div>
          <a className="scroll-cue" href="#about">
            <span>Scroll to explore</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          aria-label="Decorative SQL query card"
        >
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <div className="code-card">
            <div className="code-card-top">
              <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
              <span>curiosity.sql</span>
              <span className="code-language">SQL</span>
            </div>
            <div className="code-card-body">
              <div className="code-line"><span className="line-number">01</span><code><span className="sql-keyword">SELECT</span> <span className="sql-symbol">*</span></code></div>
              <div className="code-line"><span className="line-number">02</span><code><span className="sql-keyword">FROM</span> <span className="sql-table">skills</span></code></div>
              <div className="code-line"><span className="line-number">03</span><code><span className="sql-keyword">WHERE</span></code></div>
              <div className="code-line"><span className="line-number">04</span><code className="code-indent"><span className="sql-column">passion</span> = <span className="sql-string">'data'</span>;</code></div>
            </div>
            <div className="code-card-bottom">
              <span className="query-status"><span /> Query mindset: always curious</span>
              <span>UTF-8</span>
            </div>
          </div>
          <div className="floating-chip chip-database" aria-hidden="true"><span className="chip-icon">⌘</span> structured thinking</div>
          <div className="floating-chip chip-sql" aria-hidden="true"><span className="chip-icon">↳</span> SELECT * FROM growth</div>
          <div className="visual-caption"><span className="caption-line" /> data, with a little curiosity</div>
        </motion.div>
      </div>
      <span className="hero-index" aria-hidden="true">01 / 06</span>
    </section>
  )
}
