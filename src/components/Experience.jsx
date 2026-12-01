import { ArrowUpRight, BriefcaseBusiness, MapPin } from 'lucide-react'
import { experience } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Experience() {
  return (
    <section className="section section-experience" id="experience">
      <div className="container">
        <SectionHeading eyebrow="WHERE I'VE BEEN" title="Learning by" highlight="doing." description="Hands-on experience across product design and full stack development." />
        <div className="timeline">
          <div className="timeline-rail"><span /></div>
          <Reveal className="experience-card">
            <div className="experience-topline"><span className="experience-type"><BriefcaseBusiness size={14} /> INTERNSHIP</span><span className="experience-period">PROFESSIONAL EXPERIENCE</span></div>
            <h3>{experience.role}</h3>
            <div className="experience-company">{experience.company}<span className="company-divider">/</span><span><MapPin size={13} />{experience.location}</span></div>
            <p className="experience-intro">Contributing to real products while growing across the design-to-development process.</p>
            <ul className="responsibility-list">{experience.responsibilities.map((item) => <li key={item}><span />{item}</li>)}</ul>
            <a className="experience-mail" href="mailto:shreyamodanwal12@gmail.com?subject=Internship%20experience"><ArrowUpRight size={15} /> Let&apos;s connect about my experience</a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
