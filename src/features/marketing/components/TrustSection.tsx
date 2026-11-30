import { ClipboardCheck, LifeBuoy, ReceiptText, ShieldCheck, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { Section, SectionHeading } from '../../../components/layout/Section'
import { trust } from '../../../content/home'

const tileIcons: Record<string, LucideIcon> = {
  checkout: ShieldCheck,
  record: ReceiptText,
  review: ClipboardCheck,
  support: LifeBuoy,
}

export function TrustSection() {
  return (
    <Section>
      <SectionHeading
        display
        title={
          <>
            <span className="light">{trust.headlineLight}</span>{' '}
            <strong>{trust.headlineBold}</strong>
          </>
        }
      />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {trust.tiles.map((tile) => {
          const Icon = tileIcons[tile.id]
          return (
            <li
              key={tile.id}
              className="rounded-xl border border-border bg-raised p-6 transition-[transform,border-color] duration-base ease-standard hover:-translate-y-1 hover:border-accent/60 motion-reduce:hover:translate-y-0"
            >
              {Icon ? (
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent-soft text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              ) : null}
              <p className="mt-4 text-sm font-semibold leading-relaxed">{tile.title}</p>
            </li>
          )
        })}
      </ul>
      <Link
        to={trust.link.to}
        className="mt-8 inline-flex items-center gap-2 font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
      >
        {trust.link.label} →
      </Link>
    </Section>
  )
}
