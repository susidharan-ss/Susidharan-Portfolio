import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { techMarquee } from '../content/portfolio'

/** Words light up from muted to navy as the paragraph scrolls through the viewport. */
export function ScrollText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  )
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <span aria-hidden="true" className="mr-[0.28em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  )
}

/** Endless technology strip. Pauses on hover; static for reduced motion via CSS. */
export function Marquee() {
  const row = [...techMarquee, ...techMarquee]
  return (
    <div className="group relative overflow-hidden border-y border-white/5 bg-surface/80 py-5" aria-label="Technologies I work with">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <ul className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <li
            key={i}
            aria-hidden={i >= techMarquee.length}
            className={`flex items-center gap-3 rounded-full px-5 py-2 font-display text-lg font-bold ${
              i % techMarquee.length < 2 ? 'btn-gold' : 'bg-white/5 text-fg ring-1 ring-white/10'
            }`}
          >
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-40" />
          </li>
        ))}
      </ul>
    </div>
  )
}
