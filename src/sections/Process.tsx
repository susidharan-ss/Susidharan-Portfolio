import { motion } from 'framer-motion'
import { useState } from 'react'
import { EASE, Reveal } from '../components/motion'
import { processSteps } from '../content/portfolio'

export function Process() {
  const [open, setOpen] = useState(0)
  return (
    <section id="process" className="relative overflow-hidden py-20 lg:py-28">
      <div aria-hidden="true" className="absolute inset-x-0 inset-y-0 -z-10 bg-surface" />
      <div aria-hidden="true" className="absolute -right-24 top-0 -z-10 h-96 w-96 animate-drift rounded-full bg-brand/12 blur-3xl" />
      <div className="container-page text-white">
        <Reveal className="mb-12 max-w-2xl md:mb-16">
          <span className="eyebrow !text-brand">Development process</span>
          <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl">
            How an idea becomes a <span className="text-gradient">shipped app.</span>
          </h2>
          <p className="mt-4 text-lg text-white/65">Six steps I repeat on every project. Tap a step to explore.</p>
        </Reveal>

        <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s, i) => {
            const active = open === i
            return (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-expanded={active}
                  className={`relative h-full w-full rounded-3xl border p-6 text-left transition-colors ${
                    active ? 'border-brand/70 bg-white/10' : 'border-white/10 bg-white/[0.04] hover:bg-white/[0.08]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-display text-lg font-extrabold transition-colors ${
                        active ? 'bg-gradient-to-br from-brand to-brand-dark text-ink' : 'bg-white/10 text-white/70'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-lg font-bold leading-tight">{s.title}</h3>
                  </div>
                  <motion.div
                    initial={false}
                    animate={{ height: active ? 'auto' : 0, opacity: active ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pt-4 text-sm leading-relaxed text-white/70">{s.description}</p>
                  </motion.div>
                  {/* animated progress line to next step */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.12, duration: 0.8, ease: EASE }}
                    className="absolute inset-x-6 bottom-0 h-0.5 origin-left rounded-full bg-gradient-to-r from-brand to-transparent"
                  />
                </button>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
