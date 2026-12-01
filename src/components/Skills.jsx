import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Braces, Code2, Database, Layers3, Palette, PenTool, Server, Wrench } from 'lucide-react'
import { skills, softSkills } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const iconMap = { pen: PenTool, palette: Palette, code: Code2, server: Server, database: Database, tool: Wrench }

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState(0)
  const reduceMotion = useReducedMotion()
  const tabRefs = useRef([])
  const currentSkill = skills[activeSkill]
  const ActiveIcon = iconMap[currentSkill.icon] || Braces
  const moveTabFocus = (event, index) => {
    let nextIndex
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % skills.length
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + skills.length) % skills.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = skills.length - 1
    if (nextIndex === undefined) return
    event.preventDefault()
    setActiveSkill(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section className="section section-skills" id="skills">
      <div className="container">
        <SectionHeading eyebrow="MY TOOLKIT" title="A thoughtful mix of" highlight="skills." description="The tools and practices I use to turn ideas into complete, considered experiences." />
        <div className="skills-showcase">
          <div className="skill-selector" role="tablist" aria-label="Skill categories">
            {skills.map((group, index) => {
              const Icon = iconMap[group.icon] || Braces
              return (
                <button ref={(element) => { tabRefs.current[index] = element }} className={`skill-tab ${activeSkill === index ? 'active' : ''}`} key={group.title} type="button" role="tab" id={`skill-tab-${index}`} aria-selected={activeSkill === index} aria-controls="skill-panel" onClick={() => setActiveSkill(index)} onKeyDown={(event) => moveTabFocus(event, index)}>
                  <Icon size={17} strokeWidth={1.7} /><span>{group.title}</span><span className="skill-tab-index">0{index + 1}</span>
                </button>
              )
            })}
          </div>
          <div className="skill-display">
            <span className="skill-display-orbit skill-orbit-a" />
            <span className="skill-display-orbit skill-orbit-b" />
            <AnimatePresence mode="wait">
              <motion.div key={currentSkill.title} className="skill-panel" id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${activeSkill}`} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : 0.25 }}>
                <div className="skill-panel-heading"><span className="skill-icon"><ActiveIcon size={22} strokeWidth={1.6} /></span><span className="skill-count">DISCIPLINE 0{activeSkill + 1} / 06</span></div>
                <h3>{currentSkill.title}</h3>
                <p>Tools and practices I bring to each project.</p>
                <div className="skill-tags">{currentSkill.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.div>
            </AnimatePresence>
            <span className="skill-display-mark">SK<span>.</span></span>
          </div>
        </div>
        <Reveal className="soft-skills">
          <span className="soft-skills-label"><Layers3 size={15} /> HOW I WORK</span>
          <div className="soft-skill-list">{softSkills.map((skill, index) => <span key={skill}>{skill}{index < softSkills.length - 1 && <i />}</span>)}</div>
        </Reveal>
      </div>
    </section>
  )
}
