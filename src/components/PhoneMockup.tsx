/**
 * Abstract phone mock-up. It draws a neutral UI skeleton (no real product screens),
 * so it can sit in the hero or stand in as a clearly-marked screenshot placeholder.
 * Pass `image` to show a real screenshot instead.
 */
import { Picture } from './Picture'

type Props = {
  variant?: 0 | 1 | 2 | 3
  image?: string
  /** Draw a notch over a bare screenshot that has no status bar of its own. */
  notch?: boolean
  caption?: string
  placeholder?: boolean
  className?: string
}

export function PhoneMockup({ variant = 0, image, notch = false, caption, placeholder = false, className = '' }: Props) {
  return (
    <div
      className={`relative mx-auto aspect-[9/18.5] w-full max-w-[240px] rounded-[2.4rem] bg-surface2 p-[7px] ring-1 ring-gold/40 shadow-[0_30px_70px_-20px_rgba(214,173,96,0.35)] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-ink">
        {(!image || notch) && <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-surface2" />}
        {image ? (
          <Picture src={image} alt={caption ?? 'App screenshot'} sizes="240px" className="h-full w-full object-cover" />
        ) : (
          <Skeleton variant={variant} />
        )}
        {placeholder && !image && (
          <div className="absolute inset-x-3 bottom-3 rounded-xl bg-ink/80 px-2.5 py-1.5 text-center text-[10px] font-semibold uppercase tracking-wider text-fg ring-1 ring-gold/30 backdrop-blur">
            Placeholder · add screenshot
          </div>
        )}
      </div>
    </div>
  )
}

function Bar({ w, h = 8, tone = 'navy' }: { w: string; h?: number; tone?: 'navy' | 'brand' | 'peach' }) {
  const c = tone === 'brand' ? 'bg-brand' : tone === 'peach' ? 'bg-gold/10' : 'bg-white/10'
  return <div className={`rounded-full ${c}`} style={{ width: w, height: h }} />
}

function Skeleton({ variant }: { variant: 0 | 1 | 2 | 3 }) {
  return (
    <div className="flex h-full flex-col gap-3 px-4 pb-4 pt-9">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <Bar w="56px" h={7} />
          <Bar w="88px" h={11} />
        </div>
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand to-brand-dark" />
      </div>

      {variant === 0 && (
        <>
          <div className="rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-3.5">
            <div className="h-2 w-14 rounded-full bg-white/60" />
            <div className="mt-2 h-4 w-24 rounded-full bg-surface" />
            <div className="mt-4 h-6 w-16 rounded-full bg-white/90" />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="rounded-xl bg-surface p-2.5 shadow-sm">
                <div className={`h-12 rounded-lg ${i % 2 ? 'bg-gold/10' : 'bg-leaf/15'}`} />
                <div className="mt-2 space-y-1.5">
                  <Bar w="80%" h={6} />
                  <Bar w="50%" h={6} tone="brand" />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {variant === 1 && (
        <div className="space-y-2.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-xl bg-surface p-2.5 shadow-sm">
              <div className={`h-9 w-9 shrink-0 rounded-lg ${i % 2 ? 'bg-gold/10' : 'bg-leaf/15'}`} />
              <div className="flex-1 space-y-1.5">
                <Bar w="70%" h={7} />
                <Bar w="45%" h={6} />
              </div>
              <div className="h-5 w-5 rounded-full bg-brand/80" />
            </div>
          ))}
        </div>
      )}

      {variant === 2 && (
        <>
          <div className="relative h-40 overflow-hidden rounded-2xl bg-gold/10">
            <div className="absolute inset-0 dot-grid opacity-60" />
            <svg viewBox="0 0 200 160" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d="M20 130 C60 40 110 140 180 30" fill="none" stroke="#D6AD60" strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" />
              <circle cx="20" cy="130" r="8" fill="#101114" />
              <circle cx="180" cy="30" r="9" fill="#16B879" />
            </svg>
          </div>
          <div className="space-y-2 rounded-2xl bg-surface p-3 shadow-sm">
            <Bar w="60%" h={8} />
            <Bar w="85%" h={6} />
            <div className="h-7 rounded-full bg-surface2" />
          </div>
        </>
      )}

      {variant === 3 && (
        <>
          <div className="flex h-28 items-end gap-2 rounded-2xl bg-surface p-3 shadow-sm">
            {[40, 65, 50, 85, 60, 95, 75].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-brand to-brand-dark/70" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="space-y-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between rounded-xl bg-surface p-2.5 shadow-sm">
                <Bar w="45%" h={7} />
                <Bar w="20%" h={7} tone="brand" />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
