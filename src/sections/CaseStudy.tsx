import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  ShieldAlert,
  Users,
  Wrench,
} from 'lucide-react'
import { CoverArt } from '../components/CoverArt'
import { LaptopMockup } from '../components/LaptopMockup'
import { PhoneMockup } from '../components/PhoneMockup'
import { Reveal, Stagger, StaggerItem } from '../components/motion'
import { Tag } from '../components/ui'
import { projects } from '../content/portfolio'
import type { ArchNode, Project } from '../content/types'

const banner: Record<Project['accent'], string> = {
  orange: 'from-[#2c2314] via-[#17150f] to-ink',
  green: 'from-[#15302a] via-[#121916] to-ink',
  navy: 'from-[#23243a] via-[#15161d] to-ink',
}

function Block({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="py-10 lg:py-14">
      <Reveal className="mb-8">
        <span className="eyebrow">{eyebrow}</span>
        <h2 id={id} className="mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  )
}

const nodeStyle: Record<ArchNode['kind'], string> = {
  client: 'bg-gradient-to-br from-brand to-brand-dark text-ink',
  api: 'bg-surface2 text-white',
  service: 'bg-surface text-fg ring-1 ring-white/10',
  data: 'bg-gold/10 text-fg ring-1 ring-brand/30',
}

function Architecture({ p }: { p: Project }) {
  const col = (k: ArchNode['kind'][]) => p.architecture.filter((n) => k.includes(n.kind))
  const cols: { title: string; nodes: ArchNode[] }[] = [
    { title: 'Apps', nodes: col(['client']) },
    { title: 'API layer', nodes: col(['api']) },
    { title: 'Services & data', nodes: col(['service', 'data']) },
  ].filter((c) => c.nodes.length)

  return (
    <div className="card p-6 sm:p-8">
      <div className={`grid items-stretch gap-4 ${cols.length === 3 ? 'md:grid-cols-[1fr_auto_1fr_auto_1.2fr]' : 'md:grid-cols-[1fr_auto_1fr]'}`}>
        {cols.map((c, ci) => (
          <div key={c.title} className="contents">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-bold uppercase tracking-wider text-fg/50">{c.title}</p>
              {c.nodes.map((n, i) => (
                <motion.div
                  key={n.label}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.15 + i * 0.06 }}
                  className={`rounded-2xl px-4 py-3 ${nodeStyle[n.kind]}`}
                >
                  <p className="font-display font-bold leading-tight">{n.label}</p>
                  <p className="mt-0.5 text-xs opacity-80">{n.detail}</p>
                </motion.div>
              ))}
            </div>
            {ci < cols.length - 1 && (
              <div aria-hidden="true" className="flex items-center justify-center py-1 md:py-0">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + ci * 0.2, duration: 0.6 }}
                  className="hidden h-0.5 w-10 origin-left bg-gradient-to-r from-brand to-brand-dark md:block"
                />
                <ArrowRight size={18} className="hidden text-gold md:block" />
                <ArrowRight size={18} className="rotate-90 text-gold md:hidden" />
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">{p.architectureNote}</p>
    </div>
  )
}

export default function CaseStudy({
  slug,
  onBack,
  onOpen,
}: {
  slug: string
  onBack: () => void
  onOpen: (slug: string) => void
}) {
  const idx = projects.findIndex((x) => x.slug === slug)
  const p = projects[idx]
  if (!p) return null
  const next = projects[(idx + 1) % projects.length]
  let n = 0
  const num = (label: string) => `${String(++n).padStart(2, '0')} · ${label}`

  return (
    <article>
      {/* banner */}
      <header className={`relative isolate overflow-hidden bg-gradient-to-br ${banner[p.accent]} pb-16 pt-32 text-white sm:pb-24 sm:pt-40`}>
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-20" />
        <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-96 w-96 animate-drift rounded-full bg-gold/15 blur-3xl" />
        <div className="container-page grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold transition hover:bg-white/25"
            >
              <ArrowLeft size={16} aria-hidden="true" /> All projects
            </button>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold">Case study · {p.category}</p>
            <h1 className="mt-3 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">{p.name}</h1>
            <p className="mt-5 max-w-xl text-xl text-white/90">{p.tagline}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-gold ring-1 ring-gold/30 backdrop-blur-sm">{t}</li>
              ))}
            </ul>
          </div>
          <div className="hidden lg:block">
            <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="-rotate-2">
              <CoverArt project={p} className="h-80 rounded-[2rem] bg-white/10 ring-1 ring-white/25" />
            </motion.div>
          </div>
        </div>
      </header>

      <div className="container-page">

        <Block id="cs-intro" eyebrow={num('Overview')} title="Project introduction">
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed text-fg/80">
              {p.intro.map((t) => <Reveal key={t} as="p">{t}</Reveal>)}
            </div>
            <Reveal className="card p-6">
              <h3 className="mb-3 font-display text-lg font-bold">At a glance</h3>
              <dl className="space-y-3 text-sm">
                <div><dt className="text-muted">Category</dt><dd className="font-semibold">{p.category}</dd></div>
                <div><dt className="text-muted">Role</dt><dd className="font-semibold">{p.role}</dd></div>
                {p.facts?.map((f) => (
                  <div key={f.label}><dt className="text-muted">{f.label}</dt><dd className="font-semibold">{f.value}</dd></div>
                ))}
                <div><dt className="text-muted">Stack</dt><dd className="font-semibold">{p.tech.slice(0, 4).join(' · ')}</dd></div>
              </dl>
            </Reveal>
          </div>
        </Block>

        <Block id="cs-problem" eyebrow={num('Problem & solution')} title="Why it exists, and how it works">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="card p-7">
              <h3 className="mb-3 flex items-center gap-2 font-display text-xl font-bold"><ShieldAlert size={20} className="text-gold" aria-hidden="true" /> The problem</h3>
              {p.problem.map((t) => <p key={t} className="mb-3 leading-relaxed text-fg/80">{t}</p>)}
            </Reveal>
            <Reveal delay={0.1} className="rounded-[1.75rem] bg-surface2 p-7 text-white shadow-soft">
              <h3 className="mb-3 flex items-center gap-2 font-display text-xl font-bold"><Lightbulb size={20} className="text-brand" aria-hidden="true" /> The solution</h3>
              {p.solution.map((t) => <p key={t} className="mb-3 leading-relaxed text-white/80">{t}</p>)}
            </Reveal>
          </div>
        </Block>

        <Block id="cs-arch" eyebrow={num('Architecture')} title="High-level architecture">
          <Reveal><Architecture p={p} /></Reveal>
        </Block>

        <Block id="cs-features" eyebrow={num('Key features')} title="What the product does">
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
            {p.featureGroups.map((g) => (
              <StaggerItem key={g.heading}>
                <section className="card h-full p-6">
                  <h3 className="mb-4 flex items-center gap-3 font-display text-lg font-bold">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold/10 text-gold"><g.icon size={18} aria-hidden="true" /></span>
                    {g.heading}
                  </h3>
                  <ul className="space-y-2.5">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-2.5 text-sm leading-snug text-fg/80">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-leaf" aria-hidden="true" /> {it}
                      </li>
                    ))}
                  </ul>
                </section>
              </StaggerItem>
            ))}
          </Stagger>
        </Block>

        <Block id="cs-mine" eyebrow={num('My contributions')} title={p.kind === 'flutter' ? 'Platform scope vs. what I built' : 'What I built'}>
          <div className={`grid gap-6 ${p.platformScope ? 'md:grid-cols-[1fr_1.4fr]' : ''}`}>
            {p.platformScope && (
              <Reveal className="rounded-[1.75rem] border-2 border-dashed border-white/15 p-7">
                <Tag tone="navy"><Users size={12} className="mr-1.5" aria-hidden="true" /> Team / platform</Tag>
                {p.platformScope.map((t) => <p key={t} className="mt-4 leading-relaxed text-muted">{t}</p>)}
              </Reveal>
            )}
            <Reveal delay={0.1} className="card border-brand/30 p-7 ring-2 ring-brand/20">
              <Tag><BadgeCheck size={12} className="mr-1.5" aria-hidden="true" /> My work</Tag>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {p.contributions.map((c) => (
                  <li key={c} className="flex gap-2.5 text-sm leading-snug">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /> {c}
                  </li>
                ))}
              </ul>
              {p.contributionNote && <p className="mt-5 text-sm text-muted">{p.contributionNote}</p>}
            </Reveal>
          </div>
        </Block>

        <Block id="cs-impl" eyebrow={num('Implementation')} title="Technical implementation">
          <ol className="relative space-y-5 border-l-2 border-brand/25 pl-7">
            {p.implementation.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.04} className="relative">
                <span className="absolute -left-[2.4rem] top-1 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-dark text-xs font-extrabold text-ink ring-4 ring-ink">
                  {i + 1}
                </span>
                <h3 className="font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-1.5 max-w-3xl leading-relaxed text-fg/75">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </Block>

        {p.challenges.length > 0 && (
          <Block id="cs-challenges" eyebrow={num('Challenges & solutions')} title="Problems worth solving">
            {p.draftNotes && (
              <p className="mb-6 rounded-2xl bg-gold/10 p-4 text-sm text-gold">
                <strong>Draft:</strong> these challenge write-ups are derived from the project’s scope. Refine them in <code>src/content/projects.ts</code> with your own real experiences before publishing, then set <code>draftNotes: false</code>.
              </p>
            )}
            <Stagger className="grid gap-5 md:grid-cols-2" stagger={0.08}>
              {p.challenges.map((c) => (
                <StaggerItem key={c.challenge}>
                  <div className="card h-full p-6">
                    <p className="flex gap-3 font-display text-lg font-bold"><ShieldAlert size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />{c.challenge}</p>
                    <p className="mt-4 flex gap-3 text-sm leading-relaxed text-fg/80"><Wrench size={18} className="mt-0.5 shrink-0 text-leaf" aria-hidden="true" /><span><strong className="text-fg">Approach: </strong>{c.solution}</span></p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </Block>
        )}

        {p.screens.length > 0 && (
        <Block id="cs-screens" eyebrow={num('Screens')} title="Application mock-ups">
          <p className="mb-8 max-w-2xl text-muted">
            {p.screens.some((s) => !s.image) ? <>Placeholders are clearly marked. Add real screenshots by setting <code>image</code> on each screen in <code>src/content/projects.ts</code> (files go in <code>/public/screens</code>).</> : 'Screens from the application, shown in order.'}
          </p>
          <Stagger
            className={`grid gap-6 ${
              p.screenDevice === 'laptop'
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                : `grid-cols-2 sm:grid-cols-3 ${p.screens.length > 5 ? 'lg:grid-cols-6' : 'lg:grid-cols-5'}`
            }`}
            stagger={0.1}
          >
            {p.screens.map((s, i) => (
              <StaggerItem key={s.caption}>
                <figure>
                  <motion.div whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }} transition={{ type: 'spring', stiffness: 200, damping: 16 }}>
                    {p.screenDevice === 'laptop' && s.image ? (
                      <LaptopMockup image={s.image} caption={s.caption} />
                    ) : (
                      <PhoneMockup variant={(i % 4) as 0 | 1 | 2 | 3} image={s.image} notch={s.bare} caption={s.caption} placeholder />
                    )}
                  </motion.div>
                  <figcaption className="mt-4 text-center text-sm font-medium text-muted">{s.caption}</figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </Block>
        )}

        <Block id="cs-lessons" eyebrow={num('Lessons learned')} title="What this project taught me">
          {p.draftNotes && p.challenges.length === 0 && (
            <p className="mb-6 rounded-2xl bg-gold/10 p-4 text-sm text-gold">
              <strong>Draft:</strong> these takeaways are general, drafted from the project scope. Replace them with your own in <code>src/content/projects.ts</code>, then set <code>draftNotes: false</code>.
            </p>
          )}
          <Stagger className="grid gap-5 md:grid-cols-2" stagger={0.08}>
            {p.lessons.map((l) => (
              <StaggerItem key={l}>
                <div className="flex gap-4 rounded-3xl bg-surface p-6 shadow-soft">
                  <GraduationCap size={22} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                  <p className="leading-relaxed text-fg/80">{l}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Block>

        <Reveal className="my-14">
          <button
            type="button"
            onClick={() => onOpen(next.slug)}
            className="group flex w-full items-center justify-between gap-4 rounded-[2rem] bg-surface2 p-7 text-left text-white ring-1 ring-gold/20 transition hover:bg-surface hover:ring-gold/60 sm:p-10"
          >
            <span>
              <span className="text-sm font-semibold uppercase tracking-widest text-white/60">Next case study</span>
              <span className="mt-1 block font-display text-3xl font-extrabold sm:text-4xl">{next.name}</span>
            </span>
            <ArrowRight size={32} className="shrink-0 transition-transform group-hover:translate-x-2" aria-hidden="true" />
          </button>
        </Reveal>
      </div>
    </article>
  )
}
