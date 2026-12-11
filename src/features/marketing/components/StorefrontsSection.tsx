import { Section, SectionHeading } from '../../../components/layout/Section'
import { DeviceFrame } from '../../../components/ui/DeviceFrame'
import { FeatureChip } from '../../../components/ui/FeatureChip'
import { Photo } from '../../../components/ui/Photo'
import { WaveText } from '../../../components/ui/WaveText'
import { storefront } from '../../../content/home'

export function StorefrontsSection() {
  return (
    <Section>
      <SectionHeading
        display
        eyebrow={storefront.eyebrow}
        title={
          <>
            <span className="light">{storefront.headlineLight}</span>{' '}
            <strong>
              <WaveText text={storefront.headlineBold} />
            </strong>
          </>
        }
        description={storefront.body}
      />
      <div className="relative mt-14">
        <DeviceFrame url="store.gitshop.co/amara" className="lg:w-[78%]">
          <Photo slot="store-home" />
        </DeviceFrame>
        <DeviceFrame
          kind="phone"
          className="mx-auto mt-6 w-full max-w-[220px] shadow-[var(--shadow-overlay)] lg:absolute lg:-right-4 lg:bottom-[-2.5rem] lg:mt-0 lg:w-56"
        >
          <Photo slot="store-order-mobile" />
        </DeviceFrame>
      </div>
      <ul className="mt-12 flex flex-wrap gap-3 lg:mt-20">
        {storefront.chips.map((chip) => (
          <li key={chip.label}>
            <FeatureChip label={chip.label} soon={chip.soon} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
