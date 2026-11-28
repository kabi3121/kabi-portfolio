import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section className="section section-about" id="about">
      <div className="container">
        <SectionHeading
          eyebrow="A little about me"
          title="Learning the language behind the data."
          description="Early in my journey, curious about how well-designed databases can make information more useful."
        />
        <div className="about-grid">
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <span className="about-quote-mark" aria-hidden="true">“</span>
            <p>{portfolio.bio}</p>
            <div className="about-location"><MapPin size={15} /> {portfolio.location}</div>
          </motion.div>

          <motion.article
            className="education-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            <div className="education-card-top">
              <span className="education-icon"><GraduationCap size={21} /></span>
              <span className="card-kicker">CURRENTLY STUDYING</span>
              <ArrowUpRight size={16} className="education-arrow" aria-hidden="true" />
            </div>
            <h3>{portfolio.education.degree}</h3>
            <p>{portfolio.education.institution}</p>
            <div className="education-footer">
              <span>{portfolio.education.year}</span>
              <span className="education-status"><i /> In progress</span>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
