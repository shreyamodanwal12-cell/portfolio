import { ArrowUpRight, Blend, Brush, Code2, Lightbulb, Sparkles } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import aboutPhoto from '../assets/portrait-hero.jpg'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const strengths = [
  { icon: Blend, label: 'UI / UX design', detail: 'Thoughtful digital journeys' },
  { icon: Brush, label: 'Graphic design', detail: 'Visuals with a point of view' },
  { icon: Code2, label: 'Frontend development', detail: 'Responsive, usable interfaces' },
  { icon: Lightbulb, label: 'Creative problem solving', detail: 'Clarity from complexity' },
]

export default function About() {
  return (
    <section className="section section-about" id="about">
      <div className="container">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Designing with" highlight="intention." description="A little curiosity, a lot of care, and a belief that the best interfaces make life simpler." />
        <div className="about-layout">
          <Reveal className="about-portrait">
            <img src={aboutPhoto} alt="Shreya Kumari, UI/UX designer and frontend developer" loading="lazy" />
            <span className="about-photo-caption">A LITTLE CURIOSITY, A LOT OF CARE <i /> LUCKNOW, INDIA</span>
            <span className="about-photo-index">01 — 03</span>
          </Reveal>
          <div className="about-editorial">
            <Reveal className="about-note">
              <span className="note-kicker"><Sparkles size={14} /> DESIGN THINKING × FRONTEND</span>
              <p className="about-lead">I enjoy bringing good ideas to life — from the first user flow to the final, responsive detail.</p>
              <p className="about-summary">{profile.summary}</p>
              <p className="about-philosophy">Good design feels effortless because every detail has a reason to be there.</p>
              <a className="text-link" href={`mailto:${profile.email}`}>A little more about me <ArrowUpRight size={15} /></a>
            </Reveal>
            <div className="strength-list">
              {strengths.map(({ icon: Icon, label, detail }, index) => (
                <Reveal className="strength-row" delay={index * 0.07} key={label}>
                  <span className="strength-icon"><Icon size={18} strokeWidth={1.7} /></span>
                  <span className="strength-text"><b>{label}</b><small>{detail}</small></span>
                  <span className="strength-number">0{index + 1}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <Reveal className="about-bottom-line"><span>CURIOUS BY NATURE</span><i /><span>INTENTIONAL BY DESIGN</span><i /><span>ALWAYS LEARNING</span></Reveal>
      </div>
    </section>
  )
}
