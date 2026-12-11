import { FileUp, History, KeyRound, Layers, RefreshCw, ShieldCheck, TrendingUp, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { Section, SectionHeading } from '../../../components/layout/Section'
import { BentoGrid, BentoTile } from '../../../components/ui/BentoGrid'
import { DeviceFrame } from '../../../components/ui/DeviceFrame'
import { Photo } from '../../../components/ui/Photo'
import { repoSpotlight } from '../../../content/home'

const tileIcons: Record<string, LucideIcon> = {
  import: FileUp,
  truth: Layers,
  track: History,
  rules: ShieldCheck,
  decide: KeyRound,
  sync: RefreshCw,
  selling: TrendingUp,
}

/** Flagship home section: repo management, hero-scale bento + interactive demo. */
export function RepoSpotlight() {
  const [lead, ...rest] = repoSpotlight.tiles
  return (
    <Section>
      <SectionHeading
        display
        eyebrow={repoSpotlight.eyebrow}
        title={
          <>
            <strong>{repoSpotlight.headlineBold}</strong>{' '}
            <span className="light">{repoSpotlight.headlineLight}</span>
          </>
        }
        description={repoSpotlight.sub}
      />
      <BentoGrid className="mt-14">
        <BentoTile title={lead.title} body={lead.body} soon={lead.soon} icon={tileIcons[lead.id]} span={2} />
        <div className="stack stack-alive sm:col-span-2 lg:row-span-3">
          <DeviceFrame url="app.gitshop.co/repos" className="h-full">
            <Photo slot="app-repo-detail" className="h-full w-full object-cover object-top" />
          </DeviceFrame>
        </div>
        {rest.map((tile) => (
          <BentoTile key={tile.id} title={tile.title} body={tile.body} soon={tile.soon} icon={tileIcons[tile.id]} />
        ))}
      </BentoGrid>
      <Link
        to={repoSpotlight.link.to}
        className="mt-10 inline-flex items-center gap-2 font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
      >
        {repoSpotlight.link.label} →
      </Link>
    </Section>
  )
}
