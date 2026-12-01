import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { portfolio } from '../data/portfolioData.js'
import SocialIcon from './SocialIcon.jsx'

const filters = ['All', 'Full Stack', 'Data & AI']

function ProjectLinks({ project, onView }) {
  return (
    <div className="project-links">
      <button className="project-action project-view-button" type="button" onClick={onView}>
        View Project <ArrowUpRight size={15} />
      </button>
      {project.github ? (
        <a className="icon-action" href={project.github} target="_blank" rel="noreferrer" aria-label="View on GitHub"><SocialIcon network="github" size={16} /></a>
      ) : <button className="icon-action" type="button" disabled title="Add a GitHub URL in portfolioData.js" aria-label="GitHub link not configured"><SocialIcon network="github" size={16} /></button>}
      {project.demo ? (
        <a className="icon-action demo-action" href={project.demo} target="_blank" rel="noreferrer" aria-label="View live demo"><ArrowUpRight size={16} /></a>
      ) : <button className="icon-action" type="button" disabled title="Add a live demo URL in portfolioData.js" aria-label="Live demo link not configured"><ArrowUpRight size={16} /></button>}
    </div>
  )
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const projects = portfolio.projects.filter((project) => filter === 'All' || project.category === filter)

  return (
    <section className="section section-anchor" id="projects">
      <div className="container">
        <SectionHeading eyebrow="Selected work" title="Projects with a purpose" description="A couple of practical ideas brought to life through code." />
        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button type="button" key={item} className={filter === item ? 'filter-chip selected' : 'filter-chip'} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {projects.map((project) => (
              <motion.article
                className="project-card glass-card"
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
              >
                <div className="project-image-wrap">
                  <img className="project-image" src={project.image} alt={`${project.title} project illustration`} />
                  <span className="project-category">{project.category}</span>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                  <ProjectLinks project={project} onView={() => setSelectedProject(project)} />
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>
        {selectedProject && (
          <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null)
          }}>
            <motion.div className="project-modal glass-card" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }}>
              <button className="modal-close" type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)}><X size={19} /></button>
              <span className="eyebrow">{selectedProject.category}</span>
              <h3 id="modal-title">{selectedProject.title}</h3>
              <p>{selectedProject.details}</p>
              <h4>Highlights</h4>
              <ul>{selectedProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <div className="project-tags">{selectedProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
