import { ArrowUpRight, Award, CalendarDays, UsersRound } from 'lucide-react'
import { certification } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Certifications() {
  return (
    <section className="section section-certifications" id="certifications">
      <div className="container">
        <SectionHeading eyebrow="MILESTONES" title="Curiosity in" highlight="action." description="A collaborative experience that brought new ideas and people together." />
        <Reveal className="cert-card">
          <div className="cert-art"><div className="cert-orbit orbit-a" /><div className="cert-orbit orbit-b" /><div className="cert-badge"><Award size={32} strokeWidth={1.25} /></div><span className="cert-art-label">IDEAS INTO IMPACT</span><span className="cert-art-year">2026</span></div>
          <div className="cert-content">
            <span className="cert-type">CERTIFICATE OF PARTICIPATION</span>
            <h3>{certification.title}</h3>
            <p>{certification.organizer}</p>
            <div className="cert-meta"><span><CalendarDays size={15} />{certification.date}</span><span><UsersRound size={15} />Team {certification.team}</span></div>
            <a className="text-link" href="mailto:shreyamodanwal12@gmail.com?subject=Hackathon%20participation">Ask me about the experience <ArrowUpRight size={15} /></a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
