import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { ScreenPlaceholder } from '../content/types'
import { LaptopMockup } from './LaptopMockup'
import { PhoneMockup } from './PhoneMockup'

const INTERVAL = 2800
/** Sideways distance between neighbouring screens, as % of one phone's width. Lower = closer together. */
const SPREAD = 72
/** Web screens form a vertical deck: how far (as % of one laptop's height) neighbours sit above and below. */
const SPREAD_DECK = 78

/**
 * Real app screens on a circular carousel. The ring turns on its own, in order and in a loop
 * (the last screen swings round behind to the first), pausing while the pointer is over it or
 * the card is off screen. Dots jump to any screen. With reduced motion the ring does not auto-turn.
 */
export function ScreenReel({
  screens,
  className = '',
  device = 'phone',
}: {
  screens: ScreenPlaceholder[]
  className?: string
  device?: 'phone' | 'laptop'
}) {
  const laptop = device === 'laptop'
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { amount: 0.35 })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = screens.length

  useEffect(() => {
    if (reduce || paused || !inView) return
    const id = window.setInterval(() => setActive((a) => (a + 1) % n), INTERVAL)
    return () => window.clearInterval(id)
  }, [reduce, paused, inView, n, active])

  return (
    <div
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className={`relative isolate overflow-hidden bg-gradient-to-br from-[#33291a] to-[#15130f] ${className}`}
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-20" />
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl" />
      {/* faint orbit track */}
      <div aria-hidden="true" hidden={laptop} className="absolute left-1/2 top-1/2 -z-10 h-[34%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-gold/15" />

      <div className="absolute inset-0 grid place-items-center pb-12" style={laptop ? { perspective: 1100 } : undefined} role="group" aria-label="Application screens">
        {screens.map((s, i) => {
          // signed distance around the ring, wrapped so the loop is seamless
          let d = (i - active) % n
          if (d > n / 2) d -= n
          if (d < -n / 2) d += n
          const a = (d * 2 * Math.PI) / n
          const front = (Math.cos(a) + 1) / 2 // 1 at the front, 0 at the back
          return (
            <motion.div
              key={s.caption}
              aria-hidden={d !== 0}
              initial={false}
              animate={
                laptop
                  ? {
                      y: `${Math.sin(a) * SPREAD_DECK}%`,
                      scale: 0.62 + 0.38 * front,
                      // opaque deck: neighbours are dimmed, not see-through, and the far ones tuck away
                      opacity: front > 0.3 ? 1 : 0,
                      rotateX: -Math.sin(a) * 28,
                    }
                  : {
                      x: `${Math.sin(a) * SPREAD}%`,
                      scale: 0.55 + 0.45 * front,
                      opacity: 0.3 + 0.7 * front,
                      rotate: Math.sin(a) * 6,
                    }
              }
              // hidden deck members jump straight to their slot, so none flies across the front when the loop wraps
              transition={laptop && Math.abs(d) >= 2 ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 20 }}
              style={{ zIndex: Math.round(front * 10), gridArea: '1 / 1' }}
              className={laptop ? 'w-[86%] max-w-[640px]' : 'aspect-[9/18.5] h-[82%] max-h-[470px]'}
            >
              {laptop ? (
                <div className="relative">
                  <LaptopMockup image={s.image!} caption={s.caption} zoom={1.22} />
                  {/* dims the screens behind the active one without making them see-through */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[0.9rem] bg-black transition-opacity duration-500" style={{ opacity: d === 0 ? 0 : 0.55 }} />
                </div>
              ) : (
                <PhoneMockup image={s.image} notch={s.bare} caption={s.caption} className="!h-full !w-full !max-w-none" />
              )}
            </motion.div>
          )
        })}
      </div>

      <div className="absolute inset-x-0 bottom-3 z-20 flex flex-col items-center gap-2 px-4">
        <p className="max-w-full truncate rounded-full bg-ink/75 px-3 py-1 text-[11px] font-semibold text-fg/90 ring-1 ring-gold/25 backdrop-blur">
          {screens[active]?.caption}
        </p>
        <div className="flex items-center gap-2">
          {screens.map((s, i) => (
            <button
              key={s.caption}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show screen ${i + 1}: ${s.caption}`}
              aria-current={i === active}
              className={`h-1.5 rounded-full transition-all ${i === active ? 'w-6 bg-gold' : 'w-1.5 bg-white/30 hover:bg-white/60'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
