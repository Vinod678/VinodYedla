'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { skillCategories } from '@/lib/data'

const VP = { once: true, margin: '-60px' } as const

const LEVEL: Record<string, { pill: string; glow: string; dot: string; bar: string }> = {
  Expert:       { pill: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', glow: 'hover:shadow-[0_0_18px_rgba(52,211,153,0.15)] hover:border-emerald-500/40', dot: 'bg-emerald-400', bar: 'bg-emerald-400 w-full'   },
  Advanced:     { pill: 'bg-indigo-500/15  text-indigo-400  border-indigo-500/30',  glow: 'hover:shadow-[0_0_18px_rgba(99,102,241,0.15)]  hover:border-indigo-500/40',  dot: 'bg-indigo-400',  bar: 'bg-indigo-400  w-3/4'   },
  Intermediate: { pill: 'bg-cyan-500/15    text-cyan-400    border-cyan-500/30',    glow: 'hover:shadow-[0_0_18px_rgba(34,211,238,0.15)]   hover:border-cyan-500/40',    dot: 'bg-cyan-400',    bar: 'bg-cyan-400    w-1/2'   },
}

const CAT_GRADIENT: Record<string, string> = {
  'Programming Languages': 'from-violet-500/20 via-purple-500/5  to-transparent',
  'Backend':               'from-indigo-500/20 via-blue-500/5    to-transparent',
  'Frontend':              'from-amber-500/20  via-orange-500/5  to-transparent',
  'Databases':             'from-emerald-500/20 via-teal-500/5   to-transparent',
  'Cloud & DevOps':        'from-cyan-500/20   via-sky-500/5     to-transparent',
  'Tools':                 'from-rose-500/20   via-pink-500/5    to-transparent',
}

const CAT_ICON_BG: Record<string, string> = {
  'Programming Languages': 'bg-violet-500/15 border-violet-500/25 text-violet-300',
  'Backend':               'bg-indigo-500/15 border-indigo-500/25 text-indigo-300',
  'Frontend':              'bg-amber-500/15  border-amber-500/25  text-amber-300',
  'Databases':             'bg-emerald-500/15 border-emerald-500/25 text-emerald-300',
  'Cloud & DevOps':        'bg-cyan-500/15   border-cyan-500/25   text-cyan-300',
  'Tools':                 'bg-rose-500/15   border-rose-500/25   text-rose-300',
}

export default function Skills() {
  const [tab, setTab] = useState(0)
  const current = skillCategories[tab]
  const grad    = CAT_GRADIENT[current.name] ?? 'from-indigo-500/10 to-transparent'
  const iconBg  = CAT_ICON_BG[current.name]  ?? 'bg-indigo-500/15 border-indigo-500/25 text-indigo-300'

  return (
    <section id="skills" className="section-pad bg-bg border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VP}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">04 / Skills</span>
          <h2 className="section-title">Technologies I Use</h2>
          <div className="rule" />
        </motion.div>

        {/* ── Tab strip — horizontally scrollable ── */}
        <motion.div
          className="relative mb-8"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VP}
          transition={{ delay: 0.1 }}
        >
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {skillCategories.map((cat, i) => (
              <button
                key={cat.name}
                onClick={() => setTab(i)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap
                            transition-all duration-200 shrink-0 border ${
                  tab === i
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-[0_0_14px_rgba(99,102,241,0.35)]'
                    : 'border-line text-slate-400 hover:border-indigo-500/40 hover:text-white hover:bg-indigo-500/5'
                }`}
              >
                <span className="text-sm">{cat.icon}</span>
                <span className="hidden xs:inline sm:inline">{cat.name}</span>
              </button>
            ))}
          </div>
          {/* Right fade hint for scroll */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-bg to-transparent sm:hidden" />
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {/* ── Category header ── */}
            <div className={`mb-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-r ${grad} border border-white/5 flex items-center justify-between gap-4`}>
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center text-2xl shrink-0 ${iconBg}`}>
                  {current.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-sm sm:text-base" style={{ color: 'rgb(var(--text-primary))' }}>
                    {current.name}
                  </h3>
                  <p className="text-slate-500 text-xs mt-0.5">
                    {current.skills.length} technologies
                  </p>
                </div>
              </div>
              {/* Level legend — right side of header */}
              <div className="hidden sm:flex items-center gap-3 shrink-0">
                {Object.entries(LEVEL).map(([lvl, s]) => (
                  <span key={lvl} className="flex items-center gap-1.5 text-[10px]" style={{ color: 'rgb(var(--text-muted))' }}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                    {lvl}
                  </span>
                ))}
              </div>
            </div>

            {/* ── Mobile: horizontal list rows ── */}
            <div className="sm:hidden space-y-2">
              {current.skills.map((skill, i) => {
                const ls = LEVEL[skill.level]
                return (
                  <motion.div
                    key={skill.name}
                    className="flex items-center gap-3 p-3 rounded-xl border border-line bg-card/50 hover:border-indigo-500/30 transition-all"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    {/* Icon */}
                    <div className="w-8 h-8 relative shrink-0">
                      <Image
                        src={skill.icon}
                        alt={skill.name}
                        fill
                        className="object-contain drop-shadow-sm"
                        onError={(e) => {
                          const img = e.target as HTMLImageElement
                          img.style.display = 'none'
                          const p = img.parentElement
                          if (p) p.innerHTML = `<span class="text-xl flex items-center justify-center w-full h-full">${current.icon}</span>`
                        }}
                      />
                    </div>

                    {/* Name */}
                    <span className="flex-1 text-sm font-medium" style={{ color: 'rgb(var(--text-primary))' }}>
                      {skill.name}
                    </span>

                    {/* Level badge */}
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${ls.pill}`}>
                      {skill.level}
                    </span>
                  </motion.div>
                )
              })}
            </div>

            {/* ── sm+: grid cards ── */}
            <div className="hidden sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
              {current.skills.map((skill, i) => {
                const ls = LEVEL[skill.level]
                return (
                  <motion.div
                    key={skill.name}
                    className={`card p-4 flex flex-col items-center gap-3 group cursor-default transition-all duration-200 ${ls.glow}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.04, duration: 0.28 }}
                    whileHover={{ y: -4, transition: { duration: 0.18 } }}
                  >
                    {/* Icon */}
                    <div className="w-11 h-11 relative group-hover:scale-110 transition-transform duration-200">
                      <Image
                        src={skill.icon}
                        alt={skill.name}
                        fill
                        className="object-contain drop-shadow-sm"
                        onError={(e) => {
                          const img = e.target as HTMLImageElement
                          img.style.display = 'none'
                          const p = img.parentElement
                          if (p) p.innerHTML = `<span class="text-2xl flex items-center justify-center w-full h-full">${current.icon}</span>`
                        }}
                      />
                    </div>

                    {/* Name */}
                    <span className="text-[11px] text-center font-medium leading-tight transition-colors group-hover:text-white"
                      style={{ color: 'rgb(var(--text-secondary))' }}>
                      {skill.name}
                    </span>

                    {/* Level pill */}
                    <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full border ${ls.pill}`}>
                      {skill.level}
                    </span>

                    {/* Thin level bar */}
                    <div className="w-full h-[3px] rounded-full bg-muted overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${ls.bar.split(' ')[0]}`}
                        initial={{ width: 0 }}
                        animate={{ width: ls.bar.includes('w-full') ? '100%' : ls.bar.includes('3/4') ? '75%' : '50%' }}
                        transition={{ duration: 0.6, delay: i * 0.04 + 0.2, ease: 'easeOut' }}
                      />
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Mobile legend */}
            <div className="sm:hidden mt-5 flex items-center gap-4 flex-wrap">
              <span className="text-[10px] font-mono" style={{ color: 'rgb(var(--text-muted))' }}>Proficiency:</span>
              {Object.entries(LEVEL).map(([lvl, s]) => (
                <span key={lvl} className={`inline-flex items-center gap-1.5 text-[10px] px-2 py-0.5 rounded-full border ${s.pill}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                  {lvl}
                </span>
              ))}
            </div>

          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
