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
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <DeviceFrame url="app.gitshop.co/wallet">
            <Photo slot="app-wallet" />
          </DeviceFrame>
          <div
            aria-hidden="true"
            className="absolute -bottom-6 left-4 w-56 rounded-lg border border-border bg-raised p-4 shadow-[var(--shadow-overlay)] sm:left-8"
          >
            <p className="caption text-subtle">Every sale, split</p>
            <div className="mt-2.5 flex h-2 overflow-hidden rounded-full">
              <span className="bg-primary" style={{ width: '79%' }} />
              <span className="bg-accent" style={{ width: '21%' }} />
            </div>
            <div className="mt-3 space-y-1 font-mono text-[11px]">
              <p className="flex justify-between">
                <span className="text-muted">Supplier</span>
                <span className="tabular-nums">₦45,000</span>
              </p>
              <p className="flex justify-between">
                <span className="text-accent">Your margin</span>
                <span className="tabular-nums text-accent">₦12,000</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
