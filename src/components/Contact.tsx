import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, Mail, Send } from 'lucide-react'
import { Github, Linkedin } from './SocialIcons'
import { profile } from '../data/profile'
import { Reveal, SectionHeading } from './Shared'

export function Contact() {
  const [prepared, setPrepared] = useState(false)
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = String(data.get('subject')).trim()
    const body = `Name: ${String(data.get('name')).trim()}\nEmail: ${String(data.get('email')).trim()}\n\n${String(data.get('message')).trim()}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setPrepared(true)
  }
  return <section id="contact" className="section section-tinted"><div className="container">
    <Reveal><SectionHeading number="06" label="Contact" title={<>LET’S BUILD SOMETHING <span className="heading-accent">EXTRAORDINARY.</span></>} /></Reveal>
    <div className="contact-grid"><Reveal className="contact-info"><p>Have a project, an opportunity or a question? I’d love to hear from you.</p>
      <a href={'mailto:' + profile.email}><Mail size={19} /> {profile.email} <ArrowUpRight size={15} /></a>
      <a href={profile.github} target="_blank" rel="noreferrer"><Github size={19} /> GitHub <ArrowUpRight size={15} /></a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19} /> LinkedIn <ArrowUpRight size={15} /></a>
    </Reveal>
    <Reveal className="panel"><form className="contact-form" onSubmit={submit} onChange={() => setPrepared(false)}>
      <div className="form-row"><label>Name<input name="name" required minLength={2} maxLength={100} placeholder="Your name" autoComplete="name" /></label><label>Email<input name="email" type="email" required placeholder="you@example.com" autoComplete="email" /></label></div>
      <label>Subject<input name="subject" required minLength={3} maxLength={150} placeholder="What’s this about?" /></label>
      <label>Message<textarea name="message" required minLength={10} maxLength={4000} rows={5} placeholder="Tell me a little about your idea…" /></label>
      <button className="button primary" type="submit">Open email draft <Send size={16} /></button>
      <p className="form-note" role="status">{prepared ? 'Your email app should open with the draft. Please send it there.' : 'This opens your email app with a prepared draft.'}</p>
    </form></Reveal></div>
  </div></section>
}

