import { Award, BookOpen, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const iconMap = { book: BookOpen, sparkles: Sparkles, award: Award }

export default function Experience() {
  return (
    <section className="section section-muted" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="The journey so far"
          title="Every expert starts somewhere."
          description="No formal experience yet — just a clear direction, lots to learn, and the motivation to keep going."
        />
        <div className="timeline">
          {portfolio.experience.map((item, index) => {
            const Icon = iconMap[item.icon]
            return (
              <motion.article
                className="timeline-item"
                key={item.title}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <span className="timeline-marker"><Icon size={16} aria-hidden="true" /></span>
                <div className="timeline-content">
                  <div className="timeline-meta">
                    <span className="timeline-date">{item.date}</span>
                    {index === 0 && <span className="timeline-now"><i /> CURRENT</span>}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
