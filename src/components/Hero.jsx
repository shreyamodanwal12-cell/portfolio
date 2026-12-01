import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import profilePhoto from '../assets/portrait-hero.jpg'

const roles = ['UI/UX Designer', 'Graphic Designer', 'Frontend Developer']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const portraitOffset = useTransform(scrollY, [0, 760], [0, 34])

  useEffect(() => {
    if (reduceMotion) return undefined
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles.length), 2600)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const moveMagnetic = (event) => {
    if (reduceMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.06
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.06
    event.currentTarget.style.setProperty('--mag-x', `${x}px`)
    event.currentTarget.style.setProperty('--mag-y', `${y}px`)
  }
  const resetMagnetic = (event) => {
    event.currentTarget.style.setProperty('--mag-x', '0px')
    event.currentTarget.style.setProperty('--mag-y', '0px')
  }

  return (
    <section className="hero-section" id="home">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="hero-grid container">
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.12 }}>
          <div className="availability"><span className="availability-dot" /> OPEN TO OPPORTUNITIES</div>
          <p className="hero-hello">HELLO, I&apos;M</p>
          <h1>Shreya <span className="hero-last-name">Kumari<span className="hero-period">.</span></span></h1>
          <div className="hero-role-row"><span className="role-dash" /><motion.span key={roles[roleIndex]} className="hero-role" initial={{ opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>{roles[roleIndex]}</motion.span><span className="role-cursor" /></div>
          <p className="hero-description">I transform ideas into beautiful, meaningful and user-friendly digital experiences.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => scrollTo('projects')} onPointerMove={moveMagnetic} onPointerLeave={resetMagnetic}>Explore my work <ArrowDownRight size={17} /></button>
            <button className="button button-secondary" onClick={() => scrollTo('contact')} onPointerMove={moveMagnetic} onPointerLeave={resetMagnetic}>Let&apos;s connect <ArrowUpRight size={16} /></button>
          </div>
          <a className="resume-link" href={`mailto:${profile.email}?subject=Resume%20request%20%E2%80%94%20Shreya%20Kumari`}>Resume available on request <ArrowUpRight size={13} /></a>
          <div className="hero-bottom">
            <div className="social-links" aria-label="Social links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email Shreya"><Mail size={17} /></a>
            </div>
            <button className="scroll-hint" onClick={() => scrollTo('about')}>SCROLL TO EXPLORE <ArrowDown size={14} /></button>
          </div>
        </motion.div>
        <motion.div className="hero-visual" style={{ y: reduceMotion ? 0 : portraitOffset }} initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.12 }}>
          <div className="portrait-frame">
            <div className="portrait-background">
              <motion.img className="hero-profile-image" src={profilePhoto} alt="Shreya Kumari" loading="eager" initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.2 }} />
            </div>
          </div>
          <motion.div className="float-card float-card-top" animate={reduceMotion ? {} : { y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}><span className="float-icon">✳</span><span>Design-minded<br /><b>developer</b></span></motion.div>
          <motion.div className="float-card float-card-bottom" animate={reduceMotion ? {} : { y: [0, 8, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}><span className="mini-avatars"><i>S</i><i>UI</i></span><span>Built with<br /><b>intention</b></span></motion.div>
          <div className="visual-index">01 <span>/</span> 04</div>
          <ArrowUpRight className="visual-spark" size={18} />
        </motion.div>
      </div>
      <div className="hero-watermark">CREATIVE<br />DEVELOPER</div>
    </section>
  )
}
