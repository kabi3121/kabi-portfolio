import { ArrowUp, Heart } from 'lucide-react'
import { portfolio } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#home">{portfolio.initials}<span>.</span></a>
        <p>Designed & built with <Heart size={13} aria-label="love" /> and a little SQL.</p>
        <a className="back-to-top" href="#home">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        <span className="footer-copy">© {new Date().getFullYear()} {portfolio.name}</span>
      </div>
    </footer>
  )
}
