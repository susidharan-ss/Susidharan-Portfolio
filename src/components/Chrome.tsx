import { animate, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '../content/portfolio'

/** Gold progress bar tied to page scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-gold via-gold to-brand-dark shadow-[0_0_12px_rgba(214,173,96,0.8)]"
    />
  )
}

/**
 * Branded load screen on every page load: gold ring fills with a live percentage counter,
 * then a two-panel curtain splits open. Timer-driven so it can never get stuck over the page.
 */
export function Preloader() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(!reduce)
  const [leaving, setLeaving] = useState(false)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    if (!show) return
    document.body.style.overflow = 'hidden'
    const c = animate(0, 100, { duration: 1.5, ease: 'easeInOut', onUpdate: (v) => setPct(Math.round(v)) })
    const t1 = setTimeout(() => setLeaving(true), 1700)
    const t2 = setTimeout(() => {
      setShow(false)
      document.body.style.overflow = ''
    }, 2600)
    return () => {
      c.stop()
      clearTimeout(t1)
      clearTimeout(t2)
      document.body.style.overflow = ''
    }
  }, [show])

  if (!show) return null
  const panel = 'absolute inset-y-0 w-1/2 bg-ink transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)]'
  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[300]"
      style={{ pointerEvents: leaving ? 'none' : 'auto' }}
    >
      <div className={`${panel} left-0 ${leaving ? '-translate-x-full' : ''}`} />
      <div className={`${panel} right-0 ${leaving ? 'translate-x-full' : ''}`} />
      <div className={`absolute inset-0 grid place-items-center transition-opacity duration-500 ${leaving ? 'opacity-0' : 'opacity-100'}`}>
        <div className="text-center">
          <div className="relative mx-auto grid h-36 w-36 place-items-center">
            <div aria-hidden="true" className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-gold/30" />
            <svg viewBox="0 0 100 100" className="absolute inset-3 -rotate-90" aria-hidden="true">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
              <circle
                cx="50" cy="50" r="45" fill="none" stroke="url(#g)" strokeWidth="3" strokeLinecap="round"
                strokeDasharray="283" strokeDashoffset={283 - (283 * pct) / 100}
              />
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#EBD39B" />
                  <stop offset="1" stopColor="#A77B2C" />
                </linearGradient>
              </defs>
            </svg>
            <span className="font-display text-4xl font-extrabold text-gradient">{profile.initials}</span>
          </div>
          <p className="mt-6 font-display text-5xl font-extrabold tabular-nums text-fg">
            {pct}
            <span className="text-gold">%</span>
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-muted">{profile.title.split('|')[0].trim()}</p>
        </div>
      </div>
    </div>
  )
}
