import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import ThemeToggle from './ThemeToggle'

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Journey'],
  ['contact', 'Contact'],
]

export default function Navbar({ activeSection, theme, onThemeChange }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label={`${portfolio.name}, home`}>
          <span className="brand-mark">{portfolio.initials}</span>
          <span className="brand-name">
            Kabilesh<span>.</span>R
          </span>
        </a>

        <div className="desktop-nav">
          {links.map(([id, label]) => (
            <a
              className={`nav-link${activeSection === id ? ' active' : ''}`}
              href={`#${id}`}
              key={id}
              aria-current={activeSection === id ? 'location' : undefined}
            >
              {label}
              {activeSection === id && (
                <motion.span className="nav-indicator" layoutId="nav-indicator" />
              )}
            </a>
          ))}
          <ThemeToggle theme={theme} onToggle={onThemeChange} compact />
        </div>

        <div className="mobile-nav-actions">
          <ThemeToggle theme={theme} onToggle={onThemeChange} compact />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mobile-menu"
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {links.map(([id, label]) => (
                <a
                  className={`mobile-nav-link${activeSection === id ? ' active' : ''}`}
                  href={`#${id}`}
                  key={id}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
