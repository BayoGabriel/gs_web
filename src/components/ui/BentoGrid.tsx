import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { SoonBadge } from './SoonBadge'

export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4', className)}>
      {children}
    </div>
  )
}

type BentoTileProps = {
  title: string
  body?: string
  soon?: boolean
  icon?: LucideIcon
  /** 1 or 2 columns on large screens. */
  span?: 1 | 2
  className?: string
  children?: ReactNode
}

export function BentoTile({ title, body, soon, icon: Icon, span = 1, className, children }: BentoTileProps) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-xl border border-border bg-raised p-6',
        'transition-[transform,border-color] duration-base ease-standard',
        'hover:-translate-y-1 hover:border-accent/60',
        'motion-reduce:hover:translate-y-0',
        span === 2 && 'lg:col-span-2',
        className,
      )}
    >
      {Icon ? (
        <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-md bg-accent-soft text-accent">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      ) : null}
      <div className="flex items-center gap-2">
        <h3 className="text-base font-semibold">{title}</h3>
        {soon ? <SoonBadge /> : null}
      </div>
      {body ? <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p> : null}
      {children ? <div className="mt-auto pt-5">{children}</div> : null}
    </div>
  )
}
