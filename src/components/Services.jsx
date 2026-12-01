import { ArrowUpRight, Code2, Image, LayoutTemplate, MonitorSmartphone, PanelsTopLeft, Share2 } from 'lucide-react'
import { services } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const serviceIcons = {
  interface: PanelsTopLeft,
  website: LayoutTemplate,
  responsive: MonitorSmartphone,
  graphic: Image,
  social: Share2,
  frontend: Code2,
}

export default function Services() {
  return (
    <section className="section section-services" id="services">
      <div className="container">
        <div className="services-intro">
          <SectionHeading eyebrow="WHAT I OFFER" title="Good ideas, made" highlight="real." description="From the first sketch to the final interaction, I bring design and development together." />
          <span className="services-aside">DESIGN<br />MEETS<br /><i>DETAIL</i></span>
        </div>
        <div className="services-list">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon]
            return (
              <Reveal className={`service-row service-row-${index + 1}`} key={service.title} delay={index * 0.045}>
                <span className="service-index">0{index + 1}</span>
                <span className="service-icon"><Icon size={20} strokeWidth={1.6} /></span>
                <div className="service-copy"><h3>{service.title}</h3><p>{service.detail}</p></div>
                <ArrowUpRight className="service-arrow" size={19} />
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
