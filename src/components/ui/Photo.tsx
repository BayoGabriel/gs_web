import { imageSlots } from '../../content/images'
import { cn } from '../../lib/cn'

type PhotoProps = {
  slot: keyof typeof imageSlots | string
  className?: string
  /** Only for the LCP image: eager load + high priority. */
  priority?: boolean
  decorative?: boolean
  sizes?: string
}

/** Manifest-driven image: reserved space, lazy by default, theme treatment. */
export function Photo({ slot, className, priority, decorative, sizes }: PhotoProps) {
  const meta = imageSlots[slot]
  if (!meta) return null
  const [w, h] = meta.aspect.split('/').map(Number)
  const callerRadius = className?.includes('rounded')
  const callerSize = className ? /\b[hw]-/.test(className) : false
  const imgClass = cn(
    'block object-cover',
    !callerSize && 'h-auto w-full',
    !callerRadius && 'rounded-xl',
    meta.treatment !== 'product' && 'photo-edit grayscale-[1] contrast-[1.05]',
    className,
  )
  const imgStyle = callerSize ? undefined : { aspectRatio: `${w}/${h}` }

  const renderImg = (src: string, variant?: 'dark' | 'light') => (
    <img
      src={src}
      alt={decorative ? '' : meta.alt}
      width={w * 400}
      height={h * 400}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      aria-hidden={variant === 'light'}
      className={cn(imgClass, variant === 'dark' && 'shot-dark', variant === 'light' && 'shot-light')}
      style={imgStyle}
    />
  )

  if (!meta.light) return renderImg(meta.src)
  return (
    <>
      {renderImg(meta.src, 'dark')}
      {renderImg(meta.light, 'light')}
    </>
  )
}
