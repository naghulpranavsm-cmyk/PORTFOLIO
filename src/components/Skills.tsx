import { BrainCircuit, Code2, Globe, Wrench } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { skillGroups } from '../data/skills'
import { Reveal, SectionHeading } from './Shared'

const icons = { code: Code2, web: Globe, brain: BrainCircuit, tools: Wrench }
export function Skills() {
  const reduced = useReducedMotion()
  return <section id="skills" className="section section-tinted"><div className="container">
    <Reveal><SectionHeading number="02" label="Technical toolkit" title="Skills & technologies" description="The tools I use to build, experiment and solve problems." /></Reveal>
    <div className="skills-grid">{skillGroups.map(g => {
      const Icon = icons[g.icon as keyof typeof icons]
      return <Reveal key={g.title}><motion.div className="panel skill-card" whileHover={reduced ? undefined : { y: -4, scale: 1.015 }}><div className="panel-icon"><Icon size={22} /></div><h3>{g.title}</h3><div className="tags">{g.items.map(item => <span key={item}>{item}</span>)}</div></motion.div></Reveal>
    })}</div>
  </div></section>
}
