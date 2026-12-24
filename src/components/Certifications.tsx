import { Award, BriefcaseBusiness } from 'lucide-react'
import { certifications, experience } from '../data/profile'
import { Reveal, SectionHeading } from './Shared'

export function Certifications() {
  return <section className="section"><div className="container">
    <Reveal><SectionHeading number="05" label="Experience" title="Learning in practice" /></Reveal>
    <div className="experience-grid"><Reveal><div className="timeline">{experience.map(e => <div className="timeline-item" key={e.title + e.organization}><span className="timeline-dot" /><div className="timeline-date">{e.date}</div><h3>{e.title}</h3><div className="organization">{e.organization}</div><p>{e.description}</p></div>)}</div></Reveal>
    <Reveal className="panel cert-card"><div className="panel-icon"><Award size={23} /></div><h3>Certifications</h3>{certifications.map(c => <div className="cert-item" key={c}><Award size={17} /><span>{c}</span></div>)}</Reveal></div>
  </div></section>
}
