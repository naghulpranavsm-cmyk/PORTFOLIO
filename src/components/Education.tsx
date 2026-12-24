import { GraduationCap, MapPin } from 'lucide-react'
import { Reveal, SectionHeading } from './Shared'

export function Education() {
  return <section id="education" className="section section-tinted"><div className="container">
    <Reveal><SectionHeading number="04" label="Education" title="Academic foundation" /></Reveal>
    <Reveal className="panel education-card"><div className="education-icon"><GraduationCap size={32} /></div><div className="education-content"><div className="project-category">2023 – 2027</div><h3>Vellore Institute of Technology</h3><p>B.Tech · Computer Science and Engineering</p><p>Specialization in Artificial Intelligence and Machine Learning</p><div className="education-meta"><span><MapPin size={15} /> Chennai, India</span><span>CGPA 7.77 / 10</span><span>Expected graduation 2027</span></div></div></Reveal>
  </div></section>
}
