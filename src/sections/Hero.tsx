import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Atom, Cable, Code2, Coffee, Flame, Smartphone } from 'lucide-react'
import { useRef } from 'react'
import { PhoneMockup } from '../components/PhoneMockup'
import { SafePhoto } from '../components/PhotoCollage'
import { SocialIcon } from '../components/Icons'
import { ResumeButton } from '../components/ResumeButton'
import { Button } from '../components/ui'
import { EASE } from '../components/motion'
import { profile, socials } from '../content/portfolio'

const words = profile.heroHeadline.split(' ')
const highlightFrom = words.length - 3 // "Mobile & Web." gets the gold gradient

const badges = [
  { label: 'Flutter', icon: Smartphone, pos: 'left-0 top-[12%]', delay: '0s', core: true },
  { label: 'Dart', icon: Code2, pos: 'right-0 top-[6%]', delay: '-2s', core: true },
  { label: 'React', icon: Atom, pos: '-left-2 top-[44%]', delay: '-3s', core: false },
  { label: 'Java', icon: Coffee, pos: 'right-[-2%] top-[36%]', delay: '-1s', core: false },
  { label: 'Firebase', icon: Flame, pos: 'left-[40%] -bottom-3', delay: '-4s', core: true },
  { label: 'REST APIs', icon: Cable, pos: 'right-[2%] bottom-[16%]', delay: '-5s', core: true },
]

export function Hero({ onNavigate }: { onNavigate: (id: string) => void }) {
  const reduce = useReducedMotion()
  const t0 = reduce ? 0 : 2.3 // wait for the load screen curtain
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -40])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2])
  const [p1, , p3] = profile.photos

  return (
    <section id="home" ref={ref} className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28">
      {/* animated background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-[28rem] w-[28rem] animate-drift rounded-full bg-brand/15 blur-3xl" />
        <div className="absolute -right-24 top-40 h-[30rem] w-[30rem] animate-drift rounded-full bg-gold/15 blur-3xl [animation-delay:-8s]" />
        <div className="dot-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_65%)]" />
      </div>

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: t0, duration: 0.7, ease: EASE }}
            className="flex items-center gap-4"
          >
            <span className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-surface2 ring-2 ring-gold/70 ring-offset-4 ring-offset-ink">
              <span className="absolute font-display text-lg font-extrabold text-gradient">{profile.initials}</span>
              <SafePhoto src={p1} alt={`${profile.name} portrait`} className="relative h-full w-full object-cover object-[50%_22%]" />
            </span>
            <div>
              <p className="font-display text-xl text-muted">
                Hi, I’m <span className="inline-block origin-[70%_70%] animate-float">👋</span>
              </p>
              <p className="font-display text-3xl font-extrabold leading-none text-gradient text-gradient-shine">{profile.name}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: t0 + 0.1, duration: 0.6, ease: EASE }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold ring-1 ring-gold/30">
              <Smartphone size={16} className="text-gold" aria-hidden="true" /> {profile.title}
            </span>
            {profile.available && (
              <span className="inline-flex items-center gap-2 rounded-full bg-leaf/10 px-4 py-2 text-sm font-semibold text-leaf ring-1 ring-leaf/30">
                <span className="h-2.5 w-2.5 animate-pulse-ring rounded-full bg-leaf" aria-hidden="true" />
                {profile.availabilityText}
              </span>
            )}
          </motion.div>

          <h1 className="mt-7 text-[2.75rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4rem]" aria-label={profile.heroHeadline}>
            {words.map((w, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
                <motion.span
                  className={`inline-block ${i >= highlightFrom ? 'text-gradient text-gradient-shine' : ''}`}
                  initial={{ y: '115%', rotate: 6 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: t0 + 0.2 + i * 0.08, duration: 0.85, ease: EASE }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: t0 + 1, duration: 0.8, ease: EASE }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            {profile.heroSupport}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: t0 + 1.15, duration: 0.7, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button href="#projects" onClick={() => onNavigate('projects')}>
              Explore My Work <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <ResumeButton variant="secondary" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: t0 + 1.4, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="font-display text-4xl font-extrabold text-gradient">{profile.yearsOfExperience}</span>
              <span className="text-sm font-medium leading-tight text-muted">
                Years of
                <br />
                Experience
              </span>
            </div>
            <span className="hidden h-10 w-px bg-white/10 sm:block" aria-hidden="true" />
            <ul className="flex items-center gap-2" aria-label="Social links">
              {socials
                .filter((s) => s.key !== 'email')
                .map((s) => (
                  <li key={s.key}>
                    <motion.a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      whileHover={{ y: -3, scale: 1.08 }}
                      whileTap={{ scale: 0.94 }}
                      className="grid h-11 w-11 place-items-center rounded-full bg-white/5 text-fg ring-1 ring-gold/25 transition-colors hover:bg-gold hover:text-black"
                    >
                      <SocialIcon name={s.key} className="h-[18px] w-[18px]" />
                    </motion.a>
                  </li>
                ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* visual composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: t0 + 0.2, duration: 1.1, ease: EASE }}
          className="relative mx-auto h-[500px] w-full max-w-[460px] sm:h-[580px]"
          aria-hidden="true"
        >
          <motion.div style={{ y: glowY }} className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-gold/40 to-brand/20 blur-3xl" />
          {/* glowing orbit rings */}
          <div className="absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border-2 border-dashed border-gold/25" />
          <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-[50%] border border-gold/60 shadow-[0_0_40px_rgba(214,173,96,0.35)]" />
          <div className="absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 animate-orbit">
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_16px_4px_rgba(214,173,96,0.7)]" />
          </div>
          <div className="absolute left-1/2 top-1/2 h-[66%] w-[66%] -translate-x-1/2 -translate-y-1/2 rotate-6 rounded-[2.5rem] bg-gradient-to-br from-surface2 to-surface ring-1 ring-gold/20" />
          <div className="absolute right-[12%] top-[2%] h-6 w-6 rotate-12 rounded-md bg-leaf/80" />
          <div className="absolute bottom-[4%] left-[22%] h-4 w-4 rounded-full bg-gold" />

          <motion.div style={{ y: phoneY }} className="absolute left-1/2 top-1/2 w-[48%] -translate-x-1/2 -translate-y-1/2 -rotate-3">
            <PhoneMockup variant={0} />
          </motion.div>

          {/* portrait card */}
          <motion.div
            style={{ y: phoneY }}
            className="absolute -bottom-2 left-[-4%] hidden w-[34%] rotate-[-6deg] overflow-hidden rounded-2xl border-2 border-gold/60 bg-surface2 shadow-lift sm:block"
          >
            <div className="animate-float-slow">
              <SafePhoto src={p3} alt="" className="aspect-[3/4] w-full object-cover object-[50%_30%]" />
            </div>
          </motion.div>

          {badges.map((b, i) => (
            <motion.div
              key={b.label}
              className={`absolute ${b.pos}`}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: t0 + 0.9 + i * 0.12, type: 'spring', stiffness: 200, damping: 14 }}
            >
              <div className="animate-float" style={{ animationDelay: b.delay }}>
                <div className={`flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-sm font-semibold shadow-soft ring-1 ${b.core ? 'bg-surface2 ring-gold/30' : 'btn-gold ring-transparent'}`}>
                  <span className={`grid h-8 w-8 place-items-center rounded-xl ${b.core ? 'bg-gold/10 text-gold' : 'bg-black/15 text-black'}`}>
                    <b.icon size={16} />
                  </span>
                  {b.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
