import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useRef, type PointerEvent, type ReactNode } from 'react'
import { EASE, Reveal } from './motion'

type ButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'dark'
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
  external?: boolean
  download?: boolean
  ariaLabel?: string
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors select-none disabled:opacity-60 disabled:cursor-not-allowed'
const variants = {
  primary: 'btn-gold hover:brightness-110',
  secondary: 'bg-white/5 text-fg border border-gold/30 hover:bg-gold/10 hover:border-gold/60',
  dark: 'bg-surface2 text-fg border border-white/10 hover:border-gold/50',
}

/** Button with a subtle magnetic pull toward the pointer (desktop mouse only). */
export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  disabled,
  className = '',
  external,
  download,
  ariaLabel,
}: ButtonProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || disabled || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3)
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  const cls = `${base} ${variants[variant]} ${className}`
  const common = {
    style: { x: sx, y: sy },
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    whileTap: disabled ? undefined : { scale: 0.96 },
  }
  if (href) {
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={cls}
        aria-label={ariaLabel}
        download={download}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        onClick={onClick}
        {...common}
      >
        {children}
      </motion.a>
    )
  }
  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      {...common}
    >
      {children}
    </motion.button>
  )
}

/** Words slide up out of a mask; a gold line draws beneath. */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
}: {
  eyebrow: string
  title: string
  highlight?: string
  description?: string
  align?: 'left' | 'center'
}) {
  const words = [...title.split(' ').map((w) => ({ w, hl: false })), ...(highlight ?? '').split(' ').filter(Boolean).map((w) => ({ w, hl: true }))]
  return (
    <div className={`mb-12 max-w-2xl md:mb-16 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <Reveal y={10}>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <motion.h2
        className="mt-4 text-4xl font-extrabold leading-[1.08] sm:text-5xl"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        transition={{ staggerChildren: 0.07 }}
        aria-label={`${title} ${highlight ?? ''}`}
      >
        {words.map((x, i) => (
          <span key={i} aria-hidden="true" className="mr-[0.25em] inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span
              className={`inline-block ${x.hl ? 'text-gradient text-gradient-shine' : ''}`}
              variants={{ hidden: { y: '115%', rotate: 4 }, show: { y: 0, rotate: 0 } }}
              transition={{ duration: 0.75, ease: EASE }}
            >
              {x.w}
            </motion.span>
          </span>
        ))}
      </motion.h2>
      <motion.div
        aria-hidden="true"
        className={`mt-5 h-[3px] w-24 rounded-full bg-gradient-to-r from-gold to-brand ${align === 'center' ? 'mx-auto' : ''}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
        style={{ originX: align === 'center' ? 0.5 : 0 }}
      />
      {description && (
        <Reveal delay={0.2}>
          <p className="mt-5 text-lg leading-relaxed text-muted">{description}</p>
        </Reveal>
      )}
    </div>
  )
}

export function Tag({ children, tone = 'peach' }: { children: ReactNode; tone?: 'peach' | 'navy' | 'leaf' }) {
  const tones = {
    peach: 'bg-gold/10 text-gold ring-1 ring-gold/20',
    navy: 'bg-white/5 text-fg/90 ring-1 ring-white/10',
    leaf: 'bg-leaf/10 text-leaf ring-1 ring-leaf/20',
  }
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  )
}
