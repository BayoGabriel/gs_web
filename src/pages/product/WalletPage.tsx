import { DetailSection } from '../../components/layout/DetailSection'
import { InlineCta } from '../../components/layout/InlineCta'
import { PageFaq } from '../../components/layout/PageFaq'
import { PageHero } from '../../components/layout/PageHero'
import { Section, SectionHeading } from '../../components/layout/Section'
import { DeviceFrame } from '../../components/ui/DeviceFrame'
import { Photo } from '../../components/ui/Photo'
import { walletPayments } from '../../content/product'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'

const [collections, split, wallet, payouts, history, safeguards] = walletPayments.sections

export default function WalletPage() {
  useDocumentMeta('Wallet and payments', 'Collections, automatic splits and payouts built into every sale.')
  return (
    <>
      <PageHero
        eyebrow="Product · Wallet and payments"
        title={<><strong>{walletPayments.headlineBold}</strong> <span className="light">{walletPayments.headlineLight}</span></>}
        description={walletPayments.sub}
      />
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <SectionHeading eyebrow={wallet.title} title="Your balance, in the open." description={wallet.body} />
          <DeviceFrame url="app.gitshop.com/wallet">
            <Photo slot="app-wallet" />
          </DeviceFrame>
        </div>
      </Section>
      <DetailSection {...collections} tone="surface" image="step-4" />
      <DetailSection {...split} imageFirst media={
        <ol className="stack max-w-md space-y-4 p-6" aria-label="Payment split example">
          <li className="flex justify-between text-sm"><span>Customer pays</span><span className="font-mono tabular-nums">₦65,000</span></li>
          <li className="flex justify-between text-sm"><span>Seller earns</span><span className="font-mono tabular-nums">+₦15,500</span></li>
          <li className="flex justify-between text-sm"><span>Supplier receives</span><span className="font-mono tabular-nums">₦49,500</span></li>
        </ol>
      } />
      <DetailSection {...payouts} tone="surface" media={
        <div className="stack max-w-md p-6">
          <p className="font-semibold">Payout review</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Amount</dt><dd className="font-mono tabular-nums">₦185,000</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Destination</dt><dd className="font-mono">Bank ••••4821</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Status</dt><dd>Pending confirmation</dd></div>
          </dl>
        </div>
      } />
      <DetailSection {...history} imageFirst image="usecase-shop" />
      <DetailSection {...safeguards} tone="surface" />
      <PageFaq items={[
        { id: 'when', q: 'When does money reach my wallet?', a: 'The moment the customer pays. Collections land as pending, then confirm.' },
        { id: 'payout', q: 'How do payouts work?', a: 'Choose a bank account, review the amount and destination, confirm. Payouts stay pending until complete.' },
        { id: 'fail', q: 'What if a payout fails?', a: 'The money stays in your wallet and the payout is marked failed — never silently.' },
      ]} />
      <InlineCta title="Every order pays itself out." sub="Wallets and splits are built into every sale on GitShop." />
    </>
  )
}
