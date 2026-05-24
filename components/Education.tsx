'use client'

import { motion } from 'framer-motion'
import { FiCalendar, FiAward, FiMapPin } from 'react-icons/fi'
import { educationData } from '@/lib/data'

const VP   = { once: true, margin: '-60px' } as const
const ICON = ['🎓', '📗', '🏫']
const ACCENT = [
  { dot: 'bg-indigo-500 shadow-[0_0_0_4px_rgba(99,102,241,0.18)]', border: 'border-indigo-500/50', text: 'text-indigo-400' },
  { dot: 'bg-cyan-500 shadow-[0_0_0_4px_rgba(6,182,212,0.18)]',   border: 'border-cyan-500/50',   text: 'text-cyan-400'   },
  { dot: 'bg-violet-500 shadow-[0_0_0_4px_rgba(139,92,246,0.18)]',border: 'border-violet-500/50', text: 'text-violet-400' },
]

export default function Education() {
  return (
    <section id="education" className="section-pad bg-surface border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VP}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">05 / Education</span>
          <h2 className="section-title">Academic Background</h2>
          <div className="rule" />
        </motion.div>

        {/* Timeline — all screen sizes */}
        <div className="relative max-w-2xl">
          {/* Vertical line — center axis at 9px */}
          <div className="absolute left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-indigo-500/60 via-line to-transparent" />

          <div className="space-y-5">
            {educationData.map((edu, i) => {
              const a = ACCENT[i]
              return (
                <motion.div
                  key={edu.id}
                  className="relative pl-10"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VP}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  {/* Timeline node — left-[3px], w-3 → center = 3+6 = 9px ✓ */}
                  <div className={`absolute left-[3px] top-5 w-3 h-3 rounded-full ${a.dot}`} />

                  {/* Card */}
                  <div className={`card border-l-2 ${a.border} rounded-l-none p-4 sm:p-5`}>
                    <div className="flex items-start gap-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white font-semibold text-sm sm:text-base leading-snug mb-0.5">
                          {edu.degree}
                        </h3>
                        {edu.field && (
                          <p className={`text-xs font-medium mb-2.5 ${a.text}`}>{edu.field}</p>
                        )}

                        {/* Mobile: plain text row */}
                        <div className="flex sm:hidden flex-wrap gap-x-4 gap-y-1 mb-3">
                          <span className="flex items-center gap-1 text-slate-400 text-[11px]">
                            <FiMapPin className="w-3 h-3 shrink-0" /> {edu.institution}
                          </span>
                          <span className="flex items-center gap-1 text-slate-500 text-[11px]">
                            <FiCalendar className="w-3 h-3 shrink-0" /> {edu.duration}
                          </span>
                          {edu.grade && (
                            <span className="flex items-center gap-1 text-emerald-400 text-[11px]">
                              <FiAward className="w-3 h-3 shrink-0" /> {edu.grade}
                            </span>
                          )}
                        </div>

                        {/* sm+: styled badge chips */}
                        <div className="hidden sm:flex flex-wrap gap-2 mb-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-line bg-card text-slate-300 text-xs font-medium">
                            <FiMapPin className={`w-3 h-3 shrink-0 ${a.text}`} />
                            {edu.institution}
                          </span>
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-mono font-medium
                            ${i === 0 ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400'
                            : i === 1 ? 'bg-cyan-500/10 border-cyan-500/25 text-cyan-400'
                            :           'bg-violet-500/10 border-violet-500/25 text-violet-400'}`}
                          >
                            <FiCalendar className="w-3 h-3 shrink-0" />
                            {edu.duration}
                          </span>
                          {edu.grade && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                              <FiAward className="w-3 h-3 shrink-0" />
                              {edu.grade}
                            </span>
                          )}
                        </div>

                        {edu.description && i === 0 && (
                          <p className="text-slate-500 text-xs sm:text-[11px] leading-relaxed">
                            {edu.description}
                          </p>
                        )}
                      </div>

                      {/* Emoji — right side */}
                      <span className="text-xl sm:text-2xl mt-0.5 shrink-0">{ICON[i]}</span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
