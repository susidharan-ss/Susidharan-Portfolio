import { motion } from 'framer-motion'
import { Check, Lightbulb, Rocket, Target } from 'lucide-react'
import { PhotoCollage } from '../components/PhotoCollage'
import { ScrollText } from '../components/ScrollEffects'
import { AnimatedNumber, Reveal, Stagger, StaggerItem } from '../components/motion'
import { SectionHeading } from '../components/ui'
import { about } from '../content/portfolio'

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="About me" title="Flutter at the core," highlight="React & Java alongside." />

        <div className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="px-2 pb-8 sm:px-8">
            <PhotoCollage />
          </Reveal>

          <div>
            {about.intro.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="mb-4 text-lg leading-relaxed text-fg/80">{p}</p>
              </Reveal>
            ))}

            <Reveal>
              <p className="mt-2 rounded-2xl bg-surface p-4 text-sm leading-relaxed text-fg/80 shadow-soft">
                <strong className="text-gold">Positioning:</strong> {about.positioning}
              </p>
            </Reveal>

            <blockquote className="my-8 rounded-3xl border-l-4 border-brand bg-gold/10 p-6">
              <p className="eyebrow mb-2">
                <Lightbulb size={14} aria-hidden="true" /> Development philosophy
              </p>
              <ScrollText text={about.philosophy} className="font-display text-2xl font-semibold leading-snug" />
            </blockquote>

            <div className="grid gap-5 sm:grid-cols-2">
              <Reveal className="card p-6">
                <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-bold">
                  <Target size={18} className="text-brand" aria-hidden="true" /> What I specialize in
                </h3>
                <ul className="space-y-2.5">
                  {about.specialises.map((s) => (
                    <li key={s} className="flex gap-2.5 text-sm leading-snug text-fg/80">
                      <Check size={16} className="mt-0.5 shrink-0 text-leaf" aria-hidden="true" /> {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className="card p-6">
                <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-bold">
                  <Rocket size={18} className="text-brand" aria-hidden="true" /> How I solve problems
                </h3>
                <p className="text-sm leading-relaxed text-fg/80">{about.approach}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{about.production}</p>
              </Reveal>
            </div>
          </div>
        </div>

        <Stagger className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4" stagger={0.1}>
          {about.stats.map((s) => (
            <StaggerItem key={s.label}>
              <motion.div whileHover={{ y: -6 }} className="card h-full p-5 text-center sm:p-7">
                <p className="font-display text-2xl font-extrabold text-gradient sm:text-4xl">
                  {'value' in s ? <AnimatedNumber value={s.value} suffix={s.suffix} /> : s.text}
                </p>
                <p className="mt-2 text-sm font-medium text-muted">{s.label}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
