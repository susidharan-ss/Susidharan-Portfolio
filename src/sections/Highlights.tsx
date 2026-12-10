import { motion } from 'framer-motion'
import { Stagger, StaggerItem } from '../components/motion'
import { SectionHeading } from '../components/ui'
import { highlights } from '../content/portfolio'

export function Highlights() {
  return (
    <section id="highlights" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Highlights"
          title="What I bring to a"
          highlight="product team."
          description="Experience areas drawn from real project work, with no invented numbers."
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {highlights.map((h, i) => (
            <StaggerItem key={h.title}>
              <motion.article
                whileHover={{ y: -6 }}
                className={`h-full rounded-3xl p-7 transition-shadow hover:shadow-lift ${
                  i === 0 ? 'bg-gradient-to-br from-brand to-brand-dark text-ink' : 'card'
                }`}
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl ${
                    i === 0 ? 'bg-black/15 text-ink' : 'bg-gold/10 text-gold'
                  }`}
                >
                  <h.icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{h.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? 'text-ink/80' : 'text-muted'}`}>{h.description}</p>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
