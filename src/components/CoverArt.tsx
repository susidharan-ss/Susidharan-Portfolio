import { motion } from 'framer-motion'
import type { Project } from '../content/types'
import { BackendArt } from './BackendArt'
import { Picture } from './Picture'
import { PhoneMockup } from './PhoneMockup'
import { ScreenReel } from './ScreenReel'

const bg: Record<Project['accent'], string> = {
  orange: 'from-[#33291a] to-[#15130f]',
  green: 'from-[#1b3a2e] to-[#11171a]',
  navy: 'from-[#2a2b3a] to-[#121318]',
}

const chipPos = [
  'left-[7%] top-[14%]',
  'right-[7%] top-[22%]',
  'left-[10%] bottom-[22%]',
  'right-[9%] bottom-[14%]',
]

/** Original generated cover art. Not a screenshot. Pass project.cover to use a real image instead. */
export function CoverArt({ project, index = 0, className = '' }: { project: Project; index?: number; className?: string }) {
  const shots = project.screens.filter((s) => s.image)
  if (!project.cover && shots.length > 1) {
    return <ScreenReel screens={shots} device={project.screenDevice} className={className} />
  }
  if (project.cover) {
    return (
      <div className={`relative overflow-hidden bg-surface2 ${className}`}>
        <Picture src={project.cover} alt={`${project.name} cover`} className="h-full w-full object-cover" />
      </div>
    )
  }
  return (
    <div className={`relative isolate flex items-end justify-center overflow-hidden bg-gradient-to-br ${bg[project.accent]} ${className}`}>
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-20" />
      <div aria-hidden="true" className="absolute -right-10 -top-10 -z-10 h-48 w-48 rounded-full bg-gold/10" />
      <div aria-hidden="true" className="absolute -bottom-16 -left-10 -z-10 h-56 w-56 rounded-full bg-black/10" />

      {project.coverStyle === 'backend' ? (
        <BackendArt tech={project.tech} />
      ) : project.kind === 'flutter' ? (
        <div className="flex w-full items-end justify-center px-6 pt-10">
          <motion.div variants={{ rest: { y: 30, rotate: -4 }, hover: { y: 6, rotate: -2 } }} transition={{ type: 'spring', stiffness: 160, damping: 18 }} className="w-[44%] min-w-[130px]">
            <PhoneMockup variant={(index % 4) as 0 | 1 | 2 | 3} className="!rounded-b-none" />
          </motion.div>
          <motion.div variants={{ rest: { y: 50, rotate: 5 }, hover: { y: 22, rotate: 8 } }} transition={{ type: 'spring', stiffness: 160, damping: 18, delay: 0.03 }} className="-ml-8 hidden w-[36%] min-w-[110px] sm:block">
            <PhoneMockup variant={((index + 1) % 4) as 0 | 1 | 2 | 3} className="!rounded-b-none" />
          </motion.div>
        </div>
      ) : (
        <motion.div
          variants={{ rest: { y: 36, rotate: -2 }, hover: { y: 14, rotate: 0 } }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
          className="mx-6 mt-16 w-[86%] max-w-md overflow-hidden rounded-t-2xl bg-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center gap-1.5 bg-surface px-3 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-leaf" />
            <span className="ml-3 h-4 flex-1 rounded-full bg-white/5" />
          </div>
          <div className="grid grid-cols-[28%_1fr] gap-3 p-3">
            <div className="space-y-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className={`h-5 rounded-md ${i === index % 5 ? 'bg-brand' : 'bg-white/10'}`} />
              ))}
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="rounded-lg bg-surface p-2 shadow-sm">
                    <div className="h-1.5 w-8 rounded-full bg-white/15" />
                    <div className="mt-2 h-3.5 w-10 rounded-full bg-gradient-to-r from-brand to-brand-dark" />
                  </div>
                ))}
              </div>
              <div className="flex h-20 items-end gap-1.5 rounded-lg bg-surface p-2 shadow-sm">
                {[35, 60, 45, 80, 55, 90, 70, 50].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-gold/10" style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="h-10 rounded-lg bg-surface shadow-sm" />
            </div>
          </div>
        </motion.div>
      )}

      {project.coverIcons.slice(0, 4).map((Icon, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          variants={{ rest: { y: 0 }, hover: { y: i % 2 ? 6 : -6 } }}
          transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          className={`absolute ${chipPos[i]} grid h-11 w-11 place-items-center rounded-2xl bg-ink/75 text-gold ring-1 ring-gold/30 shadow-soft backdrop-blur animate-float`}
          style={{ animationDelay: `${-i * 1.4}s` }}
        >
          <Icon size={20} />
        </motion.span>
      ))}
    </div>
  )
}
