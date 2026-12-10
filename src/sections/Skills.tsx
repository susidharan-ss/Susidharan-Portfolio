import { motion } from 'framer-motion'
import { Stagger, StaggerItem } from '../components/motion'
import { SectionHeading } from '../components/ui'
import { skillCategories } from '../content/portfolio'

export function Skills() {
  return (
    <section id="skills" className="relative py-20 lg:py-28">
      <div aria-hidden="true" className="absolute inset-x-0 inset-y-8 -z-10 rounded-[3rem] bg-white/[0.025] ring-1 ring-white/5 sm:mx-4" />
      <div className="container-page">
        <SectionHeading
          eyebrow="Technical skills"
          title="Flutter first,"
          highlight="with a wider toolkit."
          description="Flutter and Dart are my core. React and Java are additional capabilities, and I don't rate any of them with made-up percentages."
        />

        <Stagger className="grid gap-6 md:grid-cols-2" stagger={0.1}>
          {skillCategories.map((cat, ci) => (
            <StaggerItem key={cat.title} className={ci === skillCategories.length - 1 && skillCategories.length % 2 ? 'md:col-span-2' : ''}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="card group h-full p-7"
              >
                <header className="mb-6 flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-dark text-ink shadow-lift">
                    <cat.icon size={22} aria-hidden="true" />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold">{cat.title}</h3>
                    <p className="text-sm text-muted">{cat.blurb}</p>
                  </div>
                  {cat.level === 'additional' && (
                    <span className="self-start rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-fg/60">Additional</span>
                  )}
                </header>
                <ul className="flex flex-wrap gap-2.5">
                  {cat.items.map((item) => (
                    <motion.li
                      key={item.label}
                      whileHover={{ y: -3, scale: 1.04 }}
                      className="flex items-center gap-2 rounded-2xl bg-ink px-3.5 py-2.5 text-sm font-medium ring-1 ring-white/5 transition-colors hover:bg-gold/10"
                    >
                      <item.icon size={16} className="text-gold" aria-hidden="true" />
                      {item.label}
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
