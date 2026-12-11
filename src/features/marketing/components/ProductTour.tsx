import { DeviceFrame } from '../../../components/ui/DeviceFrame'
import { Photo } from '../../../components/ui/Photo'
import { Tabs } from '../../../components/ui/Tabs'

/** Tabbed product tour — real app screens inside device frames. */
export function ProductTour() {
  return (
    <Tabs
      ariaLabel="Product tour"
      items={[
        {
          value: 'repo',
          label: 'Repo management',
          content: (
            <DeviceFrame url="app.gitshop.co/repos/shoes">
              <Photo slot="app-repo-detail" />
            </DeviceFrame>
          ),
        },
        {
          value: 'storefront',
          label: 'Storefront',
          content: (
            <DeviceFrame kind="phone" className="mx-auto max-w-sm">
              <Photo slot="store-home-mobile" />
            </DeviceFrame>
          ),
        },
        {
          value: 'wallet',
          label: 'Wallet',
          content: (
            <DeviceFrame url="app.gitshop.co/wallet">
              <Photo slot="app-wallet" />
            </DeviceFrame>
          ),
        },
        {
          value: 'mobile',
          label: 'Mobile app',
          content: (
            <DeviceFrame kind="phone" className="mx-auto max-w-sm">
              <Photo slot="mobile-home" />
            </DeviceFrame>
          ),
        },
      ]}
    />
  )
}
