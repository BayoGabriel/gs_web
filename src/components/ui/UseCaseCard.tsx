import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { Photo } from './Photo'

type UseCaseCardProps = {
  title: string
  body: string
  image: string
  to?: string
}

export function UseCaseCard({ title, body, image, to }: UseCaseCardProps) {
  const inner = (
    <>
      <div className="overflow-hidden rounded-t-xl">
        <Photo
          slot={image}
          className="rounded-none transition-transform duration-slower ease-standard group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold">{title}</h3>
          {to ? (
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-accent opacity-0 transition-opacity duration-base group-hover:opacity-100"
              aria-hidden="true"
            />
          ) : null}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
      </div>
    </>
  )
  const cls =
    'group block overflow-hidden rounded-xl border border-border bg-raised transition-[transform,border-color] duration-base ease-standard hover:-translate-y-1 hover:border-accent/60 motion-reduce:hover:translate-y-0'
  return to ? (
    <Link to={to} className={cls}>{inner}</Link>
  ) : (
    <div className={cls}>{inner}</div>
  )
}
