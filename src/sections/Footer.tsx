import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { SocialIcon } from '../components/Icons'
import { navItems, profile, socials } from '../content/portfolio'

export function Footer({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <footer className="container-page py-10">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-dark font-display text-sm font-extrabold text-ink">
            {profile.initials}
          </span>
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-fg/70">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); onNavigate(n.id) }} className="hover:text-gold">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <motion.a
              key={s.key}
              href={s.href}
              aria-label={s.label}
              target={s.key === 'email' ? undefined : '_blank'}
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              className="grid h-10 w-10 place-items-center rounded-full bg-surface text-fg shadow-soft hover:bg-gold hover:text-black"
            >
              <SocialIcon name={s.key} className="h-[17px] w-[17px]" />
            </motion.a>
          ))}
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => onNavigate('home')}
            whileHover={{ y: -3 }}
            className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-dark text-ink"
          >
            <ArrowUp size={17} />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
