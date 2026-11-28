import { motion } from 'framer-motion'
import { Code2, Database, Layers3, BarChart3, Wrench } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const iconMap = {
  code: Code2,
  database: Database,
  layers: Layers3,
  chart: BarChart3,
  wrench: Wrench,
}

export default function Skills() {
  return (
    <section className="section section-muted" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="My toolkit"
          title="Building a solid foundation."
          description="A growing set of tools and concepts I'm exploring one query, one problem at a time."
        />
        <div className="skill-legend" aria-label="Skill level legend">
          <span><i className="level-dot level-learning" /> Learning</span>
          <span><i className="level-dot level-comfortable" /> Comfortable</span>
        </div>
        <div className="skills-grid">
          {portfolio.skills.map((group, groupIndex) => {
            const Icon = iconMap[group.icon]
            return (
              <motion.article
                className="skill-card"
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: groupIndex * 0.07 }}
                whileHover={{ y: -4 }}
              >
                <div className="skill-card-heading">
                  <span className="skill-icon"><Icon size={18} aria-hidden="true" /></span>
                  <h3>{group.category}</h3>
                </div>
                <div className="skill-badges">
                  {group.items.map((skill, index) => (
                    <motion.span
                      className={`skill-badge skill-${skill.level.toLowerCase()}`}
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: groupIndex * 0.05 + index * 0.035 }}
                      title={`${skill.name}: ${skill.level}`}
                    >
                      <i className={`level-dot level-${skill.level.toLowerCase()}`} aria-hidden="true" />
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
        <p className="skills-note"><span>*</span> I’m a first-year student, so most of these are skills I’m actively learning and practicing.</p>
      </div>
    </section>
  )
}
