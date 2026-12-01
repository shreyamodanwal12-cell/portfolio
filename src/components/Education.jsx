import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { education } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Education() {
  return (
    <section className="section section-education" id="education">
      <div className="container">
        <SectionHeading eyebrow="THE FOUNDATION" title="A little" highlight="background." description="The learning journey behind the work I do today." />
        <div className="education-layout">
          <div className="education-timeline">
            {education.map((item, index) => (
              <Reveal className={`education-item ${item.accent ? 'education-current' : ''}`} delay={index * 0.08} key={item.degree}>
                <div className="education-date">{item.period}</div>
                <div className="education-dot"><GraduationCap size={15} /></div>
                <div className="education-card"><span className="education-index">0{index + 1}</span><h3>{item.degree}</h3><p>{item.institution}</p><div className="education-detail">{item.detail}</div></div>
              </Reveal>
            ))}
          </div>
          <Reveal className="education-aside">
            <span className="aside-label">THE JOURNEY</span>
            <p>Every step of learning has given me a new way to look at a problem.</p>
            <a href="#contact" onClick={(event) => { event.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>Let&apos;s make the next one count <ArrowUpRight size={15} /></a>
            <div className="education-aside-mark">SK<span>.</span></div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
