import { Marquee } from '../../../components/ui/Marquee'
import { Photo } from '../../../components/ui/Photo'
import { categories } from '../../../content/home'

const rowA = categories.slice(0, 5)
const rowB = categories.slice(5)

function CategoryPill({ label, image }: { label: string; image?: string }) {
  return (
    <span className="flex items-center gap-2.5 rounded-full border border-accent/50 bg-raised py-1.5 pl-1.5 pr-4">
      {image ? (
        <Photo slot={image} decorative className="h-7 w-7 rounded-full object-cover" />
      ) : (
        <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
      )}
      <span className="text-sm font-semibold">{label}</span>
    </span>
  )
}

export function CategoryMarquee() {
  return (
    <section aria-label="Product categories" className="border-b border-border bg-bg py-10">
      <div className="mx-auto w-full max-w-[var(--container)] px-4 sm:px-6 lg:px-8">
        <p className="overline text-center text-subtle">Built for people who move products</p>
      </div>
      <Marquee className="mt-6">
        {rowA.map((category) => (
          <CategoryPill key={category.label} {...category} />
        ))}
      </Marquee>
      <Marquee reverse className="mt-3">
        {rowB.map((category) => (
          <CategoryPill key={category.label} {...category} />
        ))}
      </Marquee>
    </section>
  )
}
