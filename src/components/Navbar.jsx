import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation, profile } from '../data/portfolioData.js'

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id)
      })
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 })
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  const goTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation">
        <button className="brand" onClick={() => goTo('home')} aria-label="Shreya, home">
          <span className="brand-mark">S<span>.</span></span><span className="brand-name">SHREYA<span> KUMARI</span></span>
        </button>
        <div className="desktop-nav">
          {navigation.map((item) => (
            <button key={item.id} className={`nav-link ${active === item.id ? 'active' : ''}`} onClick={() => goTo(item.id)}>{item.label}</button>
          ))}
        </div>
        <a className="nav-cta" href={`mailto:${profile.email}`}>Let&apos;s talk <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-nav" initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }} transition={{ duration: reduceMotion ? 0 : 0.22 }}>
            {navigation.map((item, index) => (
              <motion.button key={item.id} initial={reduceMotion ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduceMotion ? 0 : index * 0.035 }} onClick={() => goTo(item.id)} className={active === item.id ? 'active' : ''}>{item.label}<span>0{index + 1}</span></motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
