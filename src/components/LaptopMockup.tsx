/**
 * Mac-style laptop frame for web-application screenshots: thin bezel, camera dot and a hinged base.
 * The screenshot is cropped to the display from the top, so the page header always stays visible.
 */
import { Picture } from './Picture'

type Props = {
  image: string
  caption?: string
  className?: string
  /** Zoom into the top-centre of the page so small text stays readable in a small frame. */
  zoom?: number
}

export function LaptopMockup({ image, caption, className = '', zoom = 1 }: Props) {
  return (
    <div className={`relative mx-auto w-full ${className}`}>
      <div className="rounded-t-[0.9rem] bg-[#0b0b0d] p-[1.6%] pb-[1.4%] ring-1 ring-gold/40 shadow-[0_30px_70px_-20px_rgba(214,173,96,0.35)]">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[0.3rem] bg-white">
          <span aria-hidden="true" className="absolute left-1/2 top-[1.5%] z-10 h-[1.2%] min-h-[3px] w-[0.9%] min-w-[3px] -translate-x-1/2 rounded-full bg-black/60" />
          <Picture src={image} alt={caption ?? 'Web application screenshot'} sizes="(min-width: 1024px) 640px, 90vw" className="h-full w-full object-cover object-top"
            style={zoom !== 1 ? { transform: `scale(${zoom})`, transformOrigin: '50% 0%' } : undefined}
          />
        </div>
      </div>
      {/* hinge and base */}
      <div aria-hidden="true" className="relative -mx-[5%] h-[2.4%] min-h-[7px] rounded-b-[0.9rem] rounded-t-[0.15rem] bg-gradient-to-b from-[#d4d4d9] via-[#a9a9af] to-[#6f6f75] shadow-[0_18px_30px_-12px_rgba(0,0,0,0.7)]">
        <span className="absolute left-1/2 top-0 h-[45%] w-[16%] -translate-x-1/2 rounded-b-md bg-black/25" />
      </div>
    </div>
  )
}
