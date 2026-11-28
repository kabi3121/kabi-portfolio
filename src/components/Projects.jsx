import { ArrowUpRight, BookOpen, BarChart3, Database, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const iconMap = { database: Database, book: BookOpen, chart: BarChart3 }

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Small steps. Real curiosity."
          description="A few starter ideas for the kind of database and data projects I’m excited to build."
        />
        <div className="projects-grid">
          {portfolio.projects.map((project, index) => {
            const Icon = iconMap[project.icon]
            return (
              <motion.article
                className="project-card"
                key={project.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <div className={`project-art project-art-${index + 1}`}>
                  <span className="project-number">{project.number} / 03</span>
                  <span className="project-art-icon"><Icon size={35} strokeWidth={1.3} aria-hidden="true" /></span>
                  <div className="project-art-lines" aria-hidden="true"><i /><i /><i /></div>
                  <span className="placeholder-badge">PLACEHOLDER</span>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.title}`}>
                      <Github size={15} aria-hidden="true" /> GitHub
                    </a>
                    <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Live demo for ${project.title}`}>
                      Live preview <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
        <p className="projects-footnote"><span className="tiny-sparkle">✳</span> These are project concepts for now — real builds coming as I learn.</p>
      </div>
    </section>
  )
}
