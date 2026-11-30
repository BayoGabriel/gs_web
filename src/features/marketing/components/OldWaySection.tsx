import { FileStack, HandCoins, Timer } from 'lucide-react'
import { Section } from '../../../components/layout/Section'
import { WordReveal } from '../../../components/ui/WordReveal'
import { oldWay } from '../../../content/home'

const painIcons: Record<string, typeof FileStack> = {
  scattered: FileStack,
  stale: Timer,
  manual: HandCoins,
}

export function OldWaySection() {
  return (
    <Section tone="surface">
      <p className="overline text-muted">{oldWay.eyebrow}</p>
      <h2 className="display-lg mt-4 max-w-[18ch]">
        <strong>{oldWay.headlineBold}</strong>{' '}
        <span className="light">{oldWay.headlineLight}</span>
      </h2>
      <p className="body-lg measure mt-6 text-muted">{oldWay.body}</p>
      <ul className="mt-12 grid gap-5 sm:grid-cols-3">
        {oldWay.cards.map((card) => {
          const Icon = painIcons[card.id]
          return (
            <li
              key={card.id}
              className="flex items-start gap-4 rounded-xl border border-border bg-raised p-6"
            >
              {Icon ? (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-surface text-subtle">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              ) : null}
              <p className="pt-1.5 text-sm font-semibold leading-relaxed">{card.text}</p>
            </li>
          )
        })}
      </ul>
      <p className="mt-14 font-display text-3xl font-bold tracking-tight sm:text-4xl">
        <WordReveal text={oldWay.turnLine} stagger={140} underline />
      </p>
    </Section>
  )
}
