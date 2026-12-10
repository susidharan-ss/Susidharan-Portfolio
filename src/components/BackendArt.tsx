import { motion } from 'framer-motion'
import { Database, Globe, Server } from 'lucide-react'

/**
 * Illustration for backend-only work: a request flows from the API layer through services to the database.
 * It is generic on purpose. It shows no real endpoints, data or screens, only the shape of the work.
 */
function Link() {
  return (
    <div aria-hidden="true" className="relative h-7 w-px bg-gradient-to-b from-gold/60 to-gold/10">
      <motion.span
        className="absolute -left-[3px] top-0 h-[7px] w-[7px] rounded-full bg-gold shadow-[0_0_10px_2px_rgba(214,173,96,0.7)]"
        animate={{ y: [0, 22], opacity: [1, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeIn' }}
      />
    </div>
  )
}

export function BackendArt({ tech }: { tech: string[] }) {
  const db = tech.find((t) => /postgres|mysql|mongo/i.test(t)) ?? 'Database'
  const api = tech.some((t) => /rest/i.test(t)) ? 'REST APIs' : 'API layer'
  return (
    <div className="flex w-full flex-col items-center self-center px-8 pb-14 pt-16">
      <div className="flex items-center gap-2 rounded-2xl bg-ink/80 px-4 py-2.5 text-sm font-bold text-fg ring-1 ring-gold/40 shadow-soft">
        <Globe size={16} className="text-gold" aria-hidden="true" /> {api}
      </div>
      <Link />
      <div className="grid w-full max-w-sm grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            variants={{ rest: { y: 0 }, hover: { y: -6 - i * 2 } }}
            transition={{ type: 'spring', stiffness: 160, damping: 16 }}
            className="rounded-2xl bg-surface2/90 p-3 ring-1 ring-white/10 shadow-soft"
          >
            <div className="h-1 w-6 rounded-full bg-gradient-to-r from-gold to-brand-dark" />
            <Server size={18} className="mt-3 text-gold" aria-hidden="true" />
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/15" />
              <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
            </div>
          </motion.div>
        ))}
      </div>
      <Link />
      <div className="flex items-center gap-2 rounded-2xl bg-ink/80 px-4 py-2.5 text-sm font-bold text-fg ring-1 ring-gold/40 shadow-soft">
        <Database size={16} className="text-gold" aria-hidden="true" /> {db}
      </div>
    </div>
  )
}
