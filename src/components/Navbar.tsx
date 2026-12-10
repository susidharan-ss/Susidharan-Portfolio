import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navItems, profile } from '../content/portfolio'

type Props = { active: string; onNavigate: (id: string) => void; onDark?: boolean }

export function Navbar({ active, onNavigate, onDark = false }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  const light = onDark && !scrolled && !open
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    onNavigate(id)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 sm:px-4 ${
          scrolled || open
            ? 'border-white/5 bg-ink/80 shadow-soft backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#home" onClick={go('home')} className="flex items-center gap-2.5 rounded-full pr-2" aria-label={`${profile.name}, home`}>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-dark font-display text-sm font-extrabold text-ink">
            {profile.initials}
          </span>
          <span className={`hidden font-display text-base font-bold sm:block ${light ? 'text-white' : ''}`}>{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-gold' : light ? 'text-white/85 hover:text-white' : 'text-fg/70 hover:text-fg'
                    }`}
                  >
                    {item.label}
                  </a>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-gold/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={go('contact')}
            className="hidden rounded-full btn-gold px-5 py-2.5 text-sm font-semibold transition hover:brightness-110 sm:inline-block"
          >
            Let’s Talk
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full bg-gold/10 text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/5 bg-surface p-3 shadow-soft lg:hidden"
          >
            <ul className="grid gap-1">
              {navItems.map((item, i) => (
                <motion.li key={item.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 font-medium ${
                      active === item.id ? 'bg-gold/10 text-gold' : 'text-fg hover:bg-ink'
                    }`}
                  >
                    {item.label}
                    {active === item.id && <span className="h-2 w-2 rounded-full bg-brand" />}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
