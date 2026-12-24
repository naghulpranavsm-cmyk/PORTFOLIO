import { ArrowUpRight, MonitorPlay } from 'lucide-react'
import { Github, Linkedin } from './SocialIcons'
import { motion, useReducedMotion } from 'framer-motion'
import { projects } from '../data/projects'
import { ProjectArt } from './ProjectArt'
import { Reveal, SectionHeading } from './Shared'

export function Projects() {
  const reduced = useReducedMotion()
  return <section id="projects" className="section"><div className="container">
    <Reveal><SectionHeading number="03" label="Selected work" title="Projects in focus" description="A collection of AI experiments, software projects and technical concepts." /></Reveal>
    <div className="projects-grid">{projects.map(p => <Reveal key={p.title}><motion.article className="project-card" whileHover={reduced ? undefined : { y: -5 }}>
      <div className="art-wrap"><ProjectArt art={p.art} />{p.status && <span className="concept">{p.status}</span>}</div>
      <div className="project-body"><div className="project-category">{p.category}</div><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div>
        <div className="project-links">{p.github ? <a href={p.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={13} /></a> : <span title="Repository link not configured"><Github size={15} /> GitHub soon</span>}
        {p.demo ? <a href={p.demo} target="_blank" rel="noreferrer"><MonitorPlay size={15} /> Live demo <ArrowUpRight size={13} /></a> : <span title="Demo link not configured"><MonitorPlay size={15} /> Demo soon</span>}</div>
      </div>
    </motion.article></Reveal>)}</div>
  </div></section>
}

