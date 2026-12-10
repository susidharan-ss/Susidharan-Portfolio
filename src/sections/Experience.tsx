import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, CheckCircle2 } from 'lucide-react'
import { useRef } from 'react'
import { Reveal } from '../components/motion'
import { SectionHeading, Tag } from '../components/ui'
import { experience } from '../content/portfolio'

export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="Experience" title="Three years of" highlight="hands-on delivery." />

        <div ref={ref} className="relative pl-8 sm:pl-12">
          <div aria-hidden="true" className="absolute bottom-0 left-[11px] top-2 w-0.5 bg-white/10 sm:left-[19px]" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY, transformOrigin: 'top' }}
            className="absolute bottom-0 left-[11px] top-2 w-0.5 bg-gradient-to-b from-brand to-brand-dark sm:left-[19px]"
          />

          {experience.map((e) => (
            <Reveal key={e.role + e.company} className="relative">
              <span className="absolute -left-8 top-1 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-dark text-ink ring-4 ring-ink sm:-left-12 sm:h-10 sm:w-10">
                <Briefcase size={14} aria-hidden="true" />
              </span>
              <article className="card p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-extrabold">{e.role}</h3>
                    <p className="mt-1 text-muted">{e.company}</p>
                  </div>
                  <Tag>{e.period}</Tag>
                </div>
                <p className="mt-5 leading-relaxed text-fg/80">{e.summary}</p>

                <div className="mt-6 grid gap-8 md:grid-cols-[1.3fr_1fr]">
                  <div>
                    <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gold">Responsibilities</h4>
                    <ul className="space-y-2.5">
                      {e.responsibilities.map((r, i) => (
                        <motion.li
                          key={r}
                          initial={{ opacity: 0, x: -14 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.06, duration: 0.5 }}
                          className="flex gap-2.5 text-sm leading-snug"
                        >
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-leaf" aria-hidden="true" /> {r}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gold">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {e.technologies.map((t) => (
                          <Tag key={t} tone="navy">{t}</Tag>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gold">Major areas</h4>
                      <div className="flex flex-wrap gap-2">
                        {e.areas.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
