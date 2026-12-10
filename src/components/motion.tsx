import { animate, motion, useInView, useReducedMotion, type Variants } from 'framer-motion'
import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'

export const EASE = [0.22, 1, 0.36, 1] as const

type From = 'up' | 'left' | 'right' | 'scale'
const offsets = (from: From, y: number) =>
  from === 'left' ? { x: -50, y: 0, scale: 1 } : from === 'right' ? { x: 50, y: 0, scale: 1 } : from === 'scale' ? { x: 0, y: 20, scale: 0.9 } : { x: 0, y, scale: 1 }

/** Fade + blur-in from a direction when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  from = 'up',
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  y?: number
  from?: From
  className?: string
  as?: 'div' | 'li' | 'section' | 'article' | 'p'
}) {
  const Tag = motion[as] as ElementType
  const o = offsets(from, y)
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, filter: 'blur(8px)', ...o }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

export const staggerParent = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
})
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.94, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.75, ease: EASE } },
}

/** Container that staggers its <StaggerItem> children when scrolled into view. */
export function Stagger({
  children,
  className,
  stagger = 0.09,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  stagger?: number
  as?: 'div' | 'ul' | 'ol'
}) {
  const Tag = motion[as] as ElementType
  return (
    <Tag className={className} variants={staggerParent(stagger)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-70px' }}>
      {children}
    </Tag>
  )
}

export function StaggerItem({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'li' }) {
  const Tag = motion[as] as ElementType
  return (
    <Tag className={className} variants={staggerChild}>
      {children}
    </Tag>
  )
}

/** Counts up to `value` once visible. */
export function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? value : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, value, { duration: 1.6, ease: EASE, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value, reduce])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}
