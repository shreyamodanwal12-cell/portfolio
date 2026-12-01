import { ArrowUp, ArrowUpRight, Linkedin, Mail } from 'lucide-react'
import { navigation, profile } from '../data/portfolioData.js'

export default function Footer() {
  const top = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <button className="footer-brand" onClick={top}><span className="brand-mark">S<span>.</span></span><span>SHREYA KUMARI</span></button>
        <p>Thoughtful design.<br />Interfaces made with intention.</p>
        <div className="footer-nav">{navigation.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</div>
        <div className="footer-social"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17} /></a></div>
        <button className="back-top-inline" onClick={top}>BACK TO TOP <ArrowUp size={14} /></button>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Shreya Kumari. Made with care.</span><span>DESIGN × CODE × CURIOSITY <ArrowUpRight size={13} /></span></div>
    </footer>
  )
}
