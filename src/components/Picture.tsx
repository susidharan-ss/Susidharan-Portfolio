import type { ImgHTMLAttributes } from 'react'
import { imageSizes } from '../content/imageSizes'

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'width' | 'height'> & {
  src: string
  alt: string
  /** Responsive `sizes` hint, e.g. "(min-width: 640px) 384px, 90vw". */
  sizes?: string
}

/**
 * <picture> with AVIF + WebP sources and the original file as fallback.
 * Intrinsic width/height come from the generated imageSizes map (no layout shift).
 * Unknown paths (e.g. remote URLs) fall back to a plain <img>.
 */
export function Picture({ src, alt, sizes, loading = 'lazy', decoding = 'async', ...rest }: Props) {
  const key = src.replace(/\.[a-z]+$/i, '')
  const meta = imageSizes[key]
  if (!meta) return <img src={src} alt={alt} loading={loading} decoding={decoding} {...rest} />
  const [w, h, small] = meta
  const set = (ext: string) => (small ? `${key}-${small}.${ext} ${small}w, ${key}.${ext} ${w}w` : `${key}.${ext}`)
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img src={src} alt={alt} width={w} height={h} loading={loading} decoding={decoding} {...rest} />
    </picture>
  )
}
