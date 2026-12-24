import { ArrowUp } from 'lucide-react'
import { Github, Linkedin } from './SocialIcons'
import { profile } from '../data/profile'

export function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">N<span>.</span></span><span className="brand-name">Naghul Pranav</span></a><span>© {new Date().getFullYear()} M Naghul Pranav</span><div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="#home" aria-label="Back to top"><ArrowUp size={18} /></a></div></div></footer>
}

