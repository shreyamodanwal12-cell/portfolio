import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, ExternalLink, Github, Layers3, X } from 'lucide-react'
import { SiMysql, SiNodedotjs, SiReact, SiSupabase, SiTailwindcss, SiVite } from 'react-icons/si'
import matrimonialPreview from '../assets/matrimonial-preview.jpg'
import { projects } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const technologyIcons = {
  'React.js': SiReact,
  'Tailwind CSS': SiTailwindcss,
  'Node.js': SiNodedotjs,
  Vite: SiVite,
  Supabase: SiSupabase,
  MySQL: SiMysql,
}

function ProjectVisual({ type }) {
  if (type === 'books') {
    return (
      <div className="project-art book-art" aria-label="Illustrated preview of the book store website">
        <div className="book-art-browser"><span /><span /><span /></div>
        <div className="book-art-heading"><small>THE READING ROOM</small><b>A world<br />between<br /><em>covers.</em></b></div>
        <div className="book-stack"><i /><i /><i /><i /></div>
        <div className="book-art-foot">DISCOVER YOUR NEXT READ <ArrowUpRight size={12} /></div>
      </div>
    )
  }
  return (
    <div className="project-art match-art">
      <img className="matrimonial-preview" src={matrimonialPreview} alt="Preview of the matrimonial website" loading="lazy" />
    </div>
  )
}

function TechnologyList({ technologies }) {
  return (
    <div className="tech-list">
      {technologies.map((technology) => {
        const Icon = technologyIcons[technology]
        return <span key={technology}>{Icon && <Icon aria-hidden="true" />}{technology}</span>
      })}
    </div>
  )
}

function ProjectLink({ href, children, icon: Icon, primary = false }) {
  if (!href) return null
  return <a className={`project-link ${primary ? 'project-link-primary' : ''}`} href={href} target="_blank" rel="noreferrer">{children}<Icon size={14} /></a>
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!selectedProject) return undefined
    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [selectedProject])

  return (
    <section className="section section-projects" id="projects">
      <div className="container">
        <div className="projects-heading-row">
          <SectionHeading eyebrow="SELECTED WORK" title="A few things I've" highlight="made." description="Two real-world projects, shaped by the people who use them." />
          <span className="project-total"><Layers3 size={15} /> 02 PROJECTS</span>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <Reveal className={`project-card ${index % 2 ? 'project-card-reverse' : ''}`} key={project.number} delay={index * 0.08}>
              <div className="project-visual-wrap"><ProjectVisual type={project.visual} /><span className="project-number">{project.number}</span></div>
              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-feature-list">{project.features.map((feature) => <span key={feature}><i />{feature}</span>)}</div>
                <TechnologyList technologies={project.technologies} />
                <div className="project-actions">
                  <button className="project-link project-link-primary" type="button" onClick={() => setSelectedProject(project)}>View project <ArrowUpRight size={14} /></button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="projects-note"><span>MORE IN THE WORKS</span><i /><span>GOOD THINGS TAKE SHAPE</span><ArrowDownRight size={15} /></Reveal>
      </div>
      <AnimatePresence>
        {selectedProject && (
          <motion.div className="project-modal-backdrop" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null) }}>
            <motion.section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: reduceMotion ? 0 : 0.25 }}>
              <button className="project-modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details" autoFocus><X size={20} /></button>
              <div className="project-modal-visual"><ProjectVisual type={selectedProject.visual} /></div>
              <div className="project-modal-copy">
                <span className="project-category">PROJECT {selectedProject.number} / {selectedProject.category}</span>
                <h2 id="project-modal-title">{selectedProject.title}</h2>
                <p>{selectedProject.description}</p>
                <h3>Project highlights</h3>
                <ul>{selectedProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <TechnologyList technologies={selectedProject.technologies} />
                <div className="project-actions">
                  <ProjectLink href={selectedProject.liveUrl} icon={ExternalLink} primary>Live project</ProjectLink>
                  <ProjectLink href={selectedProject.githubUrl} icon={Github}>Source code</ProjectLink>
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
