import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { Preloader, ScrollProgress } from './components/Chrome'
import { Marquee } from './components/ScrollEffects'
import { Navbar } from './components/Navbar'
import { navItems, projects } from './content/portfolio'
import { useActiveSection } from './hooks/useActiveSection'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Highlights } from './sections/Highlights'
import { Process } from './sections/Process'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

const CaseStudy = lazy(() => import('./sections/CaseStudy'))

const PREFIX = '#/project/'
const parse = (hash: string) => {
  if (!hash.startsWith(PREFIX)) return null
  const slug = hash.slice(PREFIX.length)
  return projects.some((p) => p.slug === slug) ? slug : null
}
const ids = navItems.map((n) => n.id)

function scrollToId(id: string, tries = 0) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  else if (tries < 20) setTimeout(() => scrollToId(id, tries + 1), 60)
}

export default function App() {
  const [slug, setSlug] = useState<string | null>(() => parse(window.location.hash))
  const pending = useRef<string | null>(null)
  const active = useActiveSection(ids, slug === null)

  useEffect(() => {
    const sync = () => setSlug(parse(window.location.hash))
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const openProject = useCallback((s: string) => {
    window.history.pushState(null, '', `${PREFIX}${s}`)
    setSlug(s)
    window.scrollTo({ top: 0 })
  }, [])

  const navigate = useCallback(
    (id: string) => {
      if (slug !== null) {
        pending.current = id
        window.history.pushState(null, '', `#${id}`)
        setSlug(null)
      } else {
        window.history.replaceState(null, '', id === 'home' ? window.location.pathname : `#${id}`)
        scrollToId(id)
      }
    },
    [slug],
  )

  // after leaving a case study, scroll to the requested section once home has mounted
  useEffect(() => {
    if (slug === null && pending.current) {
      const id = pending.current
      pending.current = null
      scrollToId(id)
    }
  }, [slug])

  // cards get a soft gold spotlight that follows the pointer
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>('.card')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useEffect(() => {
    const p = projects.find((x) => x.slug === slug)
    document.title = p
      ? `${p.name} · Case Study | Flutter Developer Portfolio`
      : 'Flutter Developer Portfolio | 3 Years of Cross-Platform Mobile Apps'
  }, [slug])

  return (
    <MotionConfig reducedMotion="user">
      <div className="has-custom-cursor">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-surface2 focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <Preloader />
        <ScrollProgress />
        <Navbar active={slug ? 'projects' : active} onNavigate={navigate} onDark={slug !== null} />

        <AnimatePresence mode="wait" initial={false}>
          {slug ? (
            <motion.main
              id="main"
              key={slug}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Suspense fallback={<div className="grid min-h-screen place-items-center text-muted">Loading case study…</div>}>
                <CaseStudy slug={slug} onBack={() => navigate('projects')} onOpen={openProject} />
              </Suspense>
              <Footer onNavigate={navigate} />
            </motion.main>
          ) : (
            <motion.main
              id="main"
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Hero onNavigate={navigate} />
              <Marquee />
              <About />
              <Skills />
              <Experience />
              <Projects onOpen={openProject} />
              <Process />
              <Highlights />
              <Education />
              <Contact />
              <Footer onNavigate={navigate} />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
