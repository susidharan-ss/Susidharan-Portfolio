import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { Picture } from './Picture'
import { profile } from '../content/portfolio'

/**
 * Three-photo collage driven by profile.photos. Photos that fail to load (file not added yet)
 * are skipped; with none available it shows the monogram card.
 */
export function PhotoCollage() {
  const [ok, setOk] = useState<Record<string, boolean>>({})
  const [failed, setFailed] = useState<Record<string, boolean>>({})
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yMain = useTransform(scrollYProgress, [0, 1], [30, -30])
  const ySide = useTransform(scrollYProgress, [0, 1], [-20, 40])

  const photos = profile.photos.filter((p) => !failed[p])
  const anyLoaded = photos.some((p) => ok[p])
  const [main, a, b] = photos

  const img = (src: string, alt: string, cls: string) => (
    <Picture
      src={src}
      alt={alt}
      sizes="(min-width: 640px) 384px, 90vw"
      onLoad={() => setOk((o) => ({ ...o, [src]: true }))}
      onError={() => setFailed((f) => ({ ...f, [src]: true }))}
      className={cls}
    />
  )

  if (!photos.length || (!anyLoaded && failed[main ?? ''])) {
    return <Monogram />
  }

  return (
    <div ref={ref} className="relative mx-auto aspect-[4/5] w-full max-w-sm">
      <div aria-hidden="true" className="absolute -inset-3 rotate-3 rounded-[2.2rem] bg-gradient-to-br from-brand to-brand-dark opacity-90" />
      <motion.div style={{ y: yMain }} whileHover={{ rotate: -1.5, scale: 1.02 }} className="relative h-full overflow-hidden rounded-[2rem] bg-gold/10 shadow-lift">
        {main && img(main, `Portrait of ${profile.name}`, 'h-full w-full object-cover object-[50%_25%]')}
      </motion.div>
      {a && (
        <motion.div style={{ y: ySide }} whileHover={{ rotate: 0, scale: 1.05 }} className="absolute -bottom-8 -left-8 hidden w-[38%] rotate-[-7deg] overflow-hidden rounded-2xl border-4 border-ink bg-gold/10 shadow-soft sm:block">
          {img(a, `${profile.name} portrait 2`, 'aspect-[3/4] w-full object-cover object-[60%_35%]')}
        </motion.div>
      )}
      {b && (
        <motion.div style={{ y: ySide }} whileHover={{ rotate: 0, scale: 1.05 }} className="absolute -right-8 top-10 hidden w-[34%] rotate-[6deg] overflow-hidden rounded-2xl border-4 border-ink bg-gold/10 shadow-soft sm:block">
          {img(b, `${profile.name} portrait 3`, 'aspect-[3/4] w-full object-cover object-[50%_40%]')}
        </motion.div>
      )}
      <div className="absolute -bottom-5 -right-3 rounded-2xl bg-surface px-4 py-3 shadow-soft">
        <p className="text-xs text-muted">Core specialization</p>
        <p className="font-display text-base font-bold">Flutter Developer</p>
      </div>
    </div>
  )
}

function Monogram() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
      <div aria-hidden="true" className="absolute -inset-3 rotate-3 rounded-[2.2rem] bg-gradient-to-br from-brand to-brand-dark opacity-90" />
      <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-surface2 to-surface">
        <div className="text-center">
          <div className="font-display text-8xl font-extrabold text-gradient">{profile.initials}</div>
          <p className="mt-2 px-4 text-xs font-semibold uppercase tracking-widest text-muted">Add photos to /public/photos</p>
        </div>
      </div>
    </div>
  )
}

/** Image that removes itself if the file is missing, so layouts never show a broken icon. */
export function SafePhoto({ src, alt, className }: { src?: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false)
  if (!src || bad) return null
  return <Picture src={src} alt={alt} sizes="(min-width: 1024px) 420px, 90vw" loading="eager" onError={() => setBad(true)} className={className} />
}
