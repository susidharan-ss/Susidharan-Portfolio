import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Loader2, Mail, Send, TriangleAlert } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { SocialIcon } from '../components/Icons'
import { ResumeButton } from '../components/ResumeButton'
import { Reveal } from '../components/motion'
import { profile, socials } from '../content/portfolio'

type Fields = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

function validate(v: Fields): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.'
  return e
}

export function Contact() {
  const [values, setValues] = useState<Fields>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`field-${Object.keys(found)[0]}`)?.focus()
      return
    }
    // No backend configured: open the visitor's own mail client instead of pretending to send.
    if (!profile.contactEndpoint) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${values.name}`)
      const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('mailto')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(profile.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setValues({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const field =
    'mt-2 w-full rounded-2xl border bg-surface px-4 py-3.5 text-fg placeholder:text-fg/35 transition-shadow focus:border-brand focus:shadow-[0_0_0_4px_rgba(214,173,96,0.15)] focus:outline-none'

  return (
    <section id="contact" className="px-3 pb-10 pt-10 sm:px-5">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-gold/25 bg-gradient-to-br from-surface2 to-surface px-6 py-16 text-fg shadow-soft sm:px-12 lg:py-20">
        <div aria-hidden="true" className="absolute -right-20 -top-20 h-80 w-80 animate-drift rounded-full bg-gold/15 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-20" />

        <div className="relative grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                <span className="h-0.5 w-6 rounded bg-gold" /> Contact
              </span>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl">
                Have an Idea? Let’s Build Something Great Together.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">
                I’m always interested in building meaningful digital products and connecting with people who love technology.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8 space-y-3">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 rounded-2xl bg-white/15 px-5 py-4 font-medium backdrop-blur-sm transition hover:bg-white/25">
                <Mail size={20} aria-hidden="true" /> {profile.email}
              </a>
              <div className="flex flex-wrap gap-3">
                {socials
                  .filter((s) => s.key !== 'email')
                  .map((s) => (
                    <a
                      key={s.key}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-2xl bg-white/15 px-5 py-3.5 text-sm font-semibold transition hover:bg-white/25"
                    >
                      <SocialIcon name={s.key} className="h-[18px] w-[18px]" /> {s.label}
                    </a>
                  ))}
              </div>
              <div className="pt-2">
                <ResumeButton variant="dark" />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <form onSubmit={onSubmit} noValidate className="rounded-[2rem] bg-ink p-6 text-fg shadow-soft sm:p-8" aria-label="Contact form">
              <div className="space-y-5">
                {(
                  [
                    ['name', 'Your name', 'text', 'Jane Doe'],
                    ['email', 'Email address', 'email', 'you@company.com'],
                  ] as const
                ).map(([k, label, type, ph]) => (
                  <div key={k}>
                    <label htmlFor={`field-${k}`} className="text-sm font-semibold">{label}</label>
                    <input
                      id={`field-${k}`}
                      type={type}
                      value={values[k]}
                      onChange={set(k)}
                      placeholder={ph}
                      autoComplete={k === 'name' ? 'name' : 'email'}
                      aria-invalid={!!errors[k]}
                      aria-describedby={errors[k] ? `err-${k}` : undefined}
                      className={`${field} ${errors[k] ? 'border-red-500' : 'border-white/10'}`}
                    />
                    {errors[k] && <p id={`err-${k}`} role="alert" className="mt-1.5 text-sm text-red-400">{errors[k]}</p>}
                  </div>
                ))}
                <div>
                  <label htmlFor="field-message" className="text-sm font-semibold">Message</label>
                  <textarea
                    id="field-message"
                    rows={5}
                    value={values.message}
                    onChange={set('message')}
                    placeholder="Tell me about your idea or opportunity…"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                    className={`${field} resize-none ${errors.message ? 'border-red-500' : 'border-white/10'}`}
                  />
                  {errors.message && <p id="err-message" role="alert" className="mt-1.5 text-sm text-red-400">{errors.message}</p>}
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full btn-gold px-6 py-4 font-semibold transition-shadow hover:shadow-[0_14px_40px_-10px_rgba(214,173,96,0.7)] disabled:opacity-60"
              >
                {status === 'sending' ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
                {status === 'sending' ? 'Sending…' : profile.contactEndpoint ? 'Send message' : 'Open in my email app'}
              </motion.button>

              {!profile.contactEndpoint && (
                <p className="mt-3 text-center text-xs text-muted">
                  No form service is configured yet, so this opens your email app with the message prefilled.
                </p>
              )}

              <div aria-live="polite">
                <AnimatePresence>
                  {status === 'sent' && (
                    <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 flex items-center gap-2 rounded-2xl bg-leaf/10 p-3 text-sm font-medium text-leaf">
                      <CheckCircle2 size={18} aria-hidden="true" /> Thanks! Your message was sent.
                    </motion.p>
                  )}
                  {status === 'mailto' && (
                    <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 flex items-center gap-2 rounded-2xl bg-gold/10 p-3 text-sm font-medium text-gold">
                      <Mail size={18} aria-hidden="true" /> Your email app should have opened. Press send there to finish.
                    </motion.p>
                  )}
                  {status === 'error' && (
                    <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 flex items-center gap-2 rounded-2xl bg-red-500/10 p-3 text-sm font-medium text-red-300">
                      <TriangleAlert size={18} aria-hidden="true" /> Something went wrong. Please try again or email me directly.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
