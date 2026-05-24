'use client'

import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiMapPin, FiArrowRight } from 'react-icons/fi'
import { personalInfo } from '@/lib/data'

const NAV_LINKS = [
  { label: 'About',      id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects',   id: 'projects' },
  { label: 'Skills',     id: 'skills' },
  { label: 'Education',  id: 'education' },
  { label: 'Contact',    id: 'contact' },
]

const SOCIALS = [
  { icon: FiGithub,   href: personalInfo.github,               label: 'GitHub',   handle: '/Vinod678' },
  { icon: FiLinkedin, href: personalInfo.linkedin,              label: 'LinkedIn', handle: '/vinod-yedla' },
  { icon: FiMail,     href: `mailto:${personalInfo.email}`,     label: 'Email',    handle: personalInfo.email },
]

export default function Footer() {
  const goto  = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-line" style={{ background: 'rgb(var(--color-bg))' }}>

      {/* Gradient accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      {/* Main content */}
      <div className="container-xl py-12 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-8">

          {/* ── Col 1: Brand — full width on mobile, centered ── */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <button
              onClick={toTop}
              className="font-mono text-lg font-bold tracking-tight hover:text-indigo-400 transition-colors mb-3"
              style={{ color: 'rgb(var(--text-primary))' }}
            >
              vinod<span className="text-indigo-400">.</span>
            </button>
            <p className="text-sm leading-relaxed max-w-xs mb-5" style={{ color: 'rgb(var(--text-secondary))' }}>
              Senior Software Engineer specializing in Java, Spring Boot, and cloud-native backend systems.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/8">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-50" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-400" />
              </span>
              <FiMapPin className="w-3 h-3 text-indigo-400 shrink-0" />
              <span className="text-xs font-medium text-indigo-300">Hyderabad, India</span>
              <span className="text-sm">🇮🇳</span>
            </div>
          </div>

          {/* ── Col 2: Navigation ── */}
          <div>
            <p className="text-[10px] font-mono font-semibold tracking-[0.2em] uppercase mb-4"
              style={{ color: 'rgb(var(--text-muted))' }}>
              Navigate
            </p>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1">
              {NAV_LINKS.map(({ label, id }) => (
                <li key={id}>
                  <button
                    onClick={() => goto(id)}
                    className="group w-full flex items-center justify-between gap-2 py-1.5 sm:px-2.5 sm:py-2
                               sm:rounded-lg sm:border sm:border-transparent sm:hover:bg-indigo-500/8
                               sm:hover:border-indigo-500/20 transition-all duration-200"
                  >
                    <span
                      className="text-sm text-left transition-colors duration-200 hover:text-indigo-400 sm:group-hover:text-indigo-400"
                      style={{ color: 'rgb(var(--text-secondary))' }}
                    >
                      {label}
                    </span>
                    <FiArrowRight
                      className="w-3 h-3 shrink-0 hidden sm:block opacity-0 -translate-x-1
                                 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-indigo-400"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Connect ── */}
          <div>
            <p className="text-[10px] font-mono font-semibold tracking-[0.2em] uppercase mb-4"
              style={{ color: 'rgb(var(--text-muted))' }}>
              Connect
            </p>
            <ul className="space-y-3">
              {SOCIALS.map(({ icon: Icon, href, label, handle }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3 group"
                  >
                    <span className="w-7 h-7 rounded-md border border-line flex items-center justify-center
                                     text-indigo-400 group-hover:border-indigo-500/50 group-hover:bg-indigo-500/10
                                     transition-all shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="text-xs font-medium block" style={{ color: 'rgb(var(--text-primary))' }}>
                        {label}
                      </span>
                      <span className="text-[10px] font-mono break-all block" style={{ color: 'rgb(var(--text-muted))' }}>
                        {handle}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">
        <div className="container-xl py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-center sm:text-left" style={{ color: 'rgb(var(--text-muted))' }}>
            © {new Date().getFullYear()} Vinod Yedla · All rights reserved.
          </p>
          <button
            onClick={toTop}
            aria-label="Back to top"
            className="w-8 h-8 rounded-lg border border-line flex items-center justify-center
                       hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-indigo-400
                       transition-all hover:-translate-y-0.5"
            style={{ color: 'rgb(var(--text-muted))' }}
          >
            <FiArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
