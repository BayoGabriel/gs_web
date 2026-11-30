import { Check, PackageCheck, Wallet } from 'lucide-react'
import { Link } from 'react-router'
import { Section } from '../../../components/layout/Section'
import { Photo } from '../../../components/ui/Photo'
import { buttonClasses } from '../../../components/ui/buttonClasses'
import { cn } from '../../../lib/cn'
import { forSellers, forWholesalers } from '../../../content/home'
import { primaryCta, secondaryCta } from '../../../content/nav'

type AudienceBlock = {
  data: typeof forSellers
  cta: typeof primaryCta
  inverted?: boolean
  imageFirst?: boolean
}

function Audience({ data, cta, inverted, imageFirst }: AudienceBlock) {
  const text = (
    <div>
      <p className={inverted ? 'overline text-on-primary/70' : 'overline text-muted'}>
        {data.eyebrow}
      </p>
      <h2 className="display-lg mt-4 max-w-[15ch]">
        <strong>{data.headlineBold}</strong>{' '}
        <span className="light">{data.headlineLight}</span>
      </h2>
      <p className={inverted ? 'body-lg measure mt-6 text-on-primary/75' : 'body-lg measure mt-6 text-muted'}>
        {data.body}
      </p>
      <ul className="mt-8 space-y-3">
        {data.bullets.map((point) => (
          <li key={point} className="flex items-start gap-3 text-sm">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
      <Link
        to={cta.to}
        className={buttonClasses({
          variant: inverted ? 'secondary' : 'primary',
          size: 'lg',
          className: 'mt-9 ' + (inverted ? 'border-on-primary bg-on-primary text-primary hover:bg-on-primary/90' : ''),
        })}
      >
        {cta.label}
      </Link>
    </div>
  )
  const CardIcon = inverted ? Wallet : PackageCheck
  const image = (
    <div className="relative mx-auto w-full max-w-sm">
      <div
        className={cn(
          'rounded-xl border p-3',
          inverted ? 'border-on-primary/20 bg-on-primary/10' : 'border-border bg-surface',
        )}
      >
        <Photo slot={data.image} />
      </div>
      <div
        aria-hidden="true"
        className={cn(
          'absolute -bottom-4 flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs font-semibold shadow-[var(--shadow-overlay)]',
          inverted ? 'left-6 border-on-primary/20 bg-primary text-on-primary' : 'right-6 border-border bg-raised',
        )}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent-soft text-accent">
          <CardIcon className="h-3.5 w-3.5" />
        </span>
        {data.card}
      </div>
    </div>
  )
  return (
    <Section tone={inverted ? 'inverted' : 'surface'}>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {imageFirst ? image : text}
        {imageFirst ? text : image}
      </div>
    </Section>
  )
}

export function SplitFeature() {
  return (
    <>
      <Audience data={forSellers} cta={primaryCta} inverted />
      <Audience data={forWholesalers} cta={secondaryCta} imageFirst />
    </>
  )
}
