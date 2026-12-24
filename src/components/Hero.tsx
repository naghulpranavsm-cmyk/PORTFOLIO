import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Download, Sparkles } from 'lucide-react'
import { Github, Linkedin } from './SocialIcons'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { profile } from '../data/profile'

const roles = ['Aspiring Software Engineer', 'AI Engineer', 'ML Enthusiast']
function RibbonVisual() {
  const visual = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const el = visual.current
    if (!el || reduced) return
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      gsap.to(el.querySelector('.ribbon-image'), { x: ((e.clientX - r.left) / r.width - .5) * 14, y: ((e.clientY - r.top) / r.height - .5) * 14, duration: .65, overwrite: true })
    }
    const leave = () => gsap.to(el.querySelector('.ribbon-image'), { x: 0, y: 0, duration: .8, overwrite: true })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); gsap.killTweensOf(el.querySelector('.ribbon-image')) }
  }, [reduced])
  return <div className="visual-stage" ref={visual} aria-hidden="true">
    <div className="visual-halo" />
    <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
    <div className="orbit-point point-one" /><div className="orbit-point point-two" /><div className="orbit-point point-three" />
    <img className="ribbon-image" src="/ribbon.svg" alt="" fetchPriority="high" />
    <div className="visual-label label-top"><span className="label-dot" /> NEURAL FORM <b>01</b></div>
    <div className="visual-label label-bottom"><span className="mini-wave">∿</span> AI + CODE</div>
    <span className="crosshair cross-one">+</span><span className="crosshair cross-two">+</span>
  </div>
}
export function Hero() {
  const [role, setRole] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => setRole(i => (i + 1) % roles.length), 3200)
    return () => window.clearInterval(timer)
  }, [reduced])
  return <section id="home" className="hero">
    <div className="hero-grid" aria-hidden="true" />
    <div className="particles" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 7) % 100}%`, top: `${(i * 23 + 11) % 94}%`, animationDelay: `${-(i % 7)}s` }} />)}</div>
    <div className="container hero-inner">
      <motion.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
        <div className="hero-pill"><span className="pulse-dot" /> VIT Chennai <i /> Class of 2027</div>
        <p className="greeting">Hi, I'm</p>
        <h1>Naghul Pranav<span className="name-dot">.</span></h1>
        <div className="role-line"><span className="role-prefix">/</span><span className="role-slot"><AnimatePresence mode="wait"><motion.span key={role} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? {} : { opacity: 0, y: -8 }} transition={{ duration: .2 }}>{roles[role]}</motion.span></AnimatePresence></span></div>
        <h2 className="hero-tagline">Building Intelligent Solutions Through Code.</h2>
        <p className="hero-description">I’m a Computer Science student exploring software engineering, AI and machine learning.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">View projects <ArrowUpRight size={18} /></a>
          <a className="button secondary" href={profile.resume} download><Download size={17} /> Download resume</a>
        </div>
        <div className="social-row"><span>Find me on</span><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a></div>
      </motion.div>
      <RibbonVisual />
    </div>
    <div className="container hero-bottom"><a href="#about" className="scroll-cue"><span><ArrowDown size={15} /></span> Scroll to explore</a><span className="hero-index"><Sparkles size={14} /> PORTFOLIO / 01</span></div>
  </section>
}

