import { useState } from 'react'
import { ArrowUpRight, Check, Linkedin, Phone, Send } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [notice, setNotice] = useState('')

  const update = (event) => {
    setNotice('')
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const submit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(`${form.subject} — from ${form.name}`)
    const body = encodeURIComponent(`Hi Shreya,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`)
    setNotice('Your email app will open with the message ready to send.')
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section section-contact" id="contact">
      <div className="container">
        <SectionHeading eyebrow="LET'S CONNECT" title="Have a project in mind?" highlight="Let's create something amazing." description="Whether you have a project in mind or just want to say hello, my inbox is open." />
        <div className="contact-layout">
          <Reveal className="contact-aside">
            <span className="contact-aside-kicker">I'M JUST AN EMAIL AWAY</span>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={18} /></a>
            <p>Tell me what you&apos;re working on. I&apos;d love to hear about it.</p>
            <div className="contact-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /><span>Connect on LinkedIn</span><ArrowUpRight size={14} /></a>
              <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={16} /><span>{profile.phone}</span><ArrowUpRight size={14} /></a>
            </div>
            <span className="contact-watermark">HELLO</span>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.1}>
            <form className="contact-form" onSubmit={submit}>
              <div className="form-grid">
                <label>Your name<input name="name" value={form.name} onChange={update} placeholder="What should I call you?" required autoComplete="name" /></label>
                <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required autoComplete="email" /></label>
              </div>
              <label>Subject<input name="subject" value={form.subject} onChange={update} placeholder="What's this about?" required /></label>
              <label>Your message<textarea name="message" rows="4" value={form.message} onChange={update} placeholder="A little context goes a long way..." required /></label>
              <div className="form-submit-row"><button type="submit" className="button button-primary">Open email to send <Send size={15} /></button><span><Check size={14} /> Opens your email app — no data stored</span></div>
              {notice && <p className="form-notice" role="status">{notice}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
