import { useEffect, useState } from 'react'
import { imageSlots } from '../../content/images'
import { cn } from '../../lib/cn'
import { Photo } from './Photo'

type PhotoSwapProps = {
  slots: string[]
  className?: string
  /** First image is the LCP candidate. */
  priority?: boolean
  /** Milliseconds each image stays on screen. Default 2000. */
  interval?: number
  /** Show slide indicator dots. */
  indicators?: boolean
}

/** Photos fill the frame and crossfade in sequence. */
export function PhotoSwap({ slots, className, priority, interval = 2000, indicators }: PhotoSwapProps) {
  const [active, setActive] = useState(0)
  const count = Math.min(3, slots.length)

  useEffect(() => {
    if (count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setActive((i) => (i + 1) % count), interval)
    return () => window.clearInterval(id)
  }, [count, interval])

  const aspect = slots[0] ? imageSlots[slots[0]]?.aspect : undefined

  return (
    <div
      className={cn('relative w-full overflow-hidden rounded-xl', className)}
      style={aspect ? { aspectRatio: aspect.replace('/', ' / ') } : undefined}
    >
      {slots.slice(0, count).map((slot, index) => (
        <Photo
          key={slot}
          slot={slot}
          priority={priority && index === 0}
          decorative={index !== active}
          className={cn(
            'absolute inset-0 h-full w-full transition-opacity duration-700',
            index === active ? 'opacity-100' : 'opacity-0',
          )}
        />
      ))}
      {indicators && count > 1 ? (
        <div aria-hidden="true" className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
          {slots.slice(0, count).map((slot, index) => (
            <span
              key={slot}
              className={cn(
                'h-1.5 w-1.5 rounded-full transition-colors duration-base',
                index === active ? 'bg-accent' : 'bg-white/50',
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}
