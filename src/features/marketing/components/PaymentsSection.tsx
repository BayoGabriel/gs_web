import { Check } from 'lucide-react'
import { Section, SectionHeading } from '../../../components/layout/Section'
import { DeviceFrame } from '../../../components/ui/DeviceFrame'
import { Photo } from '../../../components/ui/Photo'
import { payments } from '../../../content/home'

export function PaymentsSection() {
  return (
    <Section tone="surface">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            display
            eyebrow={payments.eyebrow}
            title={
              <>
                <strong>{payments.headlineBold}</strong>{' '}
                <span className="light">{payments.headlineLight}</span>
              </>
            }
            description={payments.body}
          />
          <ul className="mt-8 space-y-3">
            {payments.bullets.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <DeviceFrame url="app.gitshop.com/wallet">
          <Photo slot="app-wallet" />
        </DeviceFrame>
      </div>
    </Section>
  )
}
