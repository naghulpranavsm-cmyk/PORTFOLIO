import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Code2, Compass } from 'lucide-react'
import { certifications, profile } from '../data/profile'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'
import { Reveal, SectionHeading } from './Shared'

function StatNumber({ value }: { value: number }) {
  const ref = useRef<HTMLElement>(null)
  const visible = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [count, setCount] = useState(value)
  useEffect(() => {
    if (!visible || reduced) return
    const animation = animate(0, value, { duration: .7, onUpdate: n => setCount(Math.round(n)) })
    return () => animation.stop()
  }, [visible, reduced, value])
  return <strong ref={ref}>{count.toString().padStart(2, '0')}</strong>
}

export function About() {
  const stats = [
    { value: profile.stats.projects ?? projects.filter(p => !p.status).length, label: 'Projects developed' },
    { value: profile.stats.technologies ?? new Set(skillGroups.flatMap(g => g.items)).size, label: 'Technologies listed' },
    { value: profile.stats.certifications ?? certifications.length, label: 'Certifications earned' },
  ]
  return <section id="about" className="section"><div className="container">
    <Reveal><SectionHeading number="01" label="About me" title="Curious mind. Practical builder." /></Reveal>
    <div className="about-grid">
      <Reveal className="panel about-main"><div className="panel-icon"><Compass size={22} /></div><h3>From ideas to working systems</h3><p>I’m M Naghul Pranav, a Computer Science student specializing in <strong>Artificial Intelligence and Machine Learning</strong> at VIT Chennai. I enjoy turning complex problems into useful software and exploring how AI can make applications more capable.</p><p>My experience spans Python applications, model output evaluation and collaborative development. I’m looking to grow as a software and AI engineer through hands-on work.</p><a className="text-link" href="#education">Explore my education <ArrowUpRight size={16} /></a></Reveal>
      <Reveal className="panel about-side"><div className="panel-icon"><Code2 size={22} /></div><h3>At a glance</h3><div className="stat-list">{stats.map(s => <div className="stat" key={s.label}><StatNumber value={s.value} /><span>{s.label}</span></div>)}</div></Reveal>
    </div>
  </div></section>
}
