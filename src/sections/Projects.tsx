import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { PointerEvent } from 'react'
import { CoverArt } from '../components/CoverArt'
import { Reveal } from '../components/motion'
import { SectionHeading, Tag } from '../components/ui'
import { projects } from '../content/portfolio'
import type { Project } from '../content/types'

function ProjectCard({ p, index, onOpen }: { p: Project; index: number; onOpen: (slug: string) => void }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-3, 3]), { stiffness: 150, damping: 18 })

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <Reveal delay={index * 0.04}>
      <div style={{ perspective: 1400 }}>
        <motion.article
          whileHover="hover"
          initial="rest"
          animate="rest"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
          className="card grid overflow-hidden transition-shadow hover:shadow-lift lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative">
            <CoverArt project={p} index={index} className="h-full min-h-[460px]" />
            <span className="absolute left-5 top-5 rounded-full bg-ink/75 px-3 py-1 text-xs font-bold text-gold ring-1 ring-gold/30 backdrop-blur">{p.status}</span>
            {!p.cover && !p.screens.some((s) => s.image) && (
              <span className="absolute bottom-3 left-5 rounded-md bg-ink/70 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-fg/80 backdrop-blur">
                Illustrative cover art · not an actual screen
              </span>
            )}
          </div>

          <div className="flex flex-col p-7 sm:p-10">
            <p className="eyebrow">{p.category}</p>
            <h3 className="mt-3 text-3xl font-extrabold sm:text-4xl">{p.name}</h3>
            <p className="mt-1 font-display text-lg font-semibold text-gold">{p.tagline}</p>
            <p className="mt-4 leading-relaxed text-muted">{p.description}</p>

            <div className="mt-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-fg/50">Technologies</p>
              <ul className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t}><Tag tone="navy">{t}</Tag></li>
                ))}
              </ul>
            </div>
            <div className="mt-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-fg/50">My responsibilities</p>
              <ul className="flex flex-wrap gap-2">
                {p.responsibilities.map((t) => (
                  <li key={t}><Tag>{t}</Tag></li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <motion.button
                type="button"
                onClick={() => onOpen(p.slug)}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2 rounded-full bg-surface2 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-surface hover:ring-1 hover:ring-gold/70"
                aria-label={`View case study: ${p.name}`}
              >
                View Case Study
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </motion.button>
            </div>
          </div>
        </motion.article>
      </div>
    </Reveal>
  )
}

export function Projects({ onOpen }: { onOpen: (slug: string) => void }) {
  const flutter = projects.filter((p) => p.kind === 'flutter')
  const fullstack = projects.filter((p) => p.kind === 'fullstack')
  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Featured projects"
          title="Real products,"
          highlight="real responsibilities."
          description="Each case study separates what the platform does from what I personally built."
        />
        <Reveal className="mb-6">
          <p className="eyebrow">Flutter · my core specialization</p>
        </Reveal>
        <div className="space-y-8">
          {flutter.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} onOpen={onOpen} />
          ))}
        </div>

        <Reveal className="mb-6 mt-16">
          <p className="eyebrow">React & Java · additional full-stack work</p>
        </Reveal>
        <div className="space-y-8">
          {fullstack.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i + flutter.length} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  )
}
