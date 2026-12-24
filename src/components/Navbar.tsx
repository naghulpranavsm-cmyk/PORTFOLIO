import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const links = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact']
export function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const update = () => {
      const ids = ['home', 'about', 'skills', 'projects', 'education', 'contact']
      let current = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 150) current = id
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) current = 'contact'
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <header className="site-header"><div className="nav-wrap">
    <a className="brand" href="#home" aria-label="Naghul Pranav home" onClick={() => setOpen(false)}><span className="brand-mark">N<span>.</span></span><span className="brand-name">Naghul<span> Pranav</span></span></a>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(l => <a key={l} href={'#' + l.toLowerCase()} className={active === l.toLowerCase() ? 'active' : ''} aria-current={active === l.toLowerCase() ? 'location' : undefined}>{l}</a>)}</nav>
    <a className="nav-contact" href="#contact">Let's talk <span>↗</span></a>
    <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>{links.map(l => <a key={l} className={active === l.toLowerCase() ? 'active' : ''} href={'#' + l.toLowerCase()} onClick={() => setOpen(false)}>{l}</a>)}</motion.nav>}</AnimatePresence>
  </div></header>
}
