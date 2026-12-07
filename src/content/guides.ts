/** Long-form help articles, published under /guides/<slug>. Linked from the app's help centre. */

export type GuideSection = {
  title: string
  body: string
  /** Optional bullets rendered under the body. */
  list?: string[]
}

export type GuideArticle = {
  slug: string
  title: string
  description: string
  sections: GuideSection[]
}

export const guideArticles: GuideArticle[] = [
  {
    slug: 'getting-started-as-a-supplier',
    title: 'Getting started as a supplier',
    description: 'Create a repo, add items and let sellers fork it.',
    sections: [
      {
        title: 'What a repo is',
        body: 'A repo is your managed product catalogue on GitShop: products, prices, stock and the rules for selling them. You update it in one place, and every seller who forks it sells the same catalogue under their own store name.',
      },
      {
        title: 'Create your repo',
        body: 'Sign up as a wholesaler, open Repositories and create a repo. Give it a clear name — sellers see it when they browse catalogues to fork.',
      },
      {
        title: 'Add your products',
        body: 'Bring products in from a spreadsheet, or upload photos and fill in the details by hand. Add variants, SKUs and categories as you go, and keep stock counts current — what stores can sell matches what you can ship.',
      },
      {
        title: 'Set the price sellers build on',
        body: 'Every product carries your wholesale price. When a seller forks the repo they add their own markup on top, so set a price that leaves room for their margin.',
      },
      {
        title: 'Let sellers fork it',
        body: 'Public repos can be forked by any seller. Each fork becomes a storefront under the seller\u2019s name — you fulfil the orders, they earn the markup.',
      },
      {
        title: 'Fulfil what comes in',
        body: 'When a customer pays, the order routes to you already paid, with the items, address and notes attached. Accept it, ship it and mark it delivered — everyone on the order sees the same timeline.',
      },
    ],
  },
  {
    slug: 'forking-and-pricing',
    title: 'Forking and pricing',
    description: 'Fork a public repo, set your markup and publish a store.',
    sections: [
      {
        title: 'Browse repos',
        body: 'Explore public repos and filter by category to see what each catalogue offers before you fork it. Forking is how you stock your store without holding inventory.',
      },
      {
        title: 'Fork in one step',
        body: 'One action gives you your own copy of the repo for your own store. Fork as many repos as you like — they all sell through the same storefront.',
      },
      {
        title: 'Set your markup',
        body: 'Add your margin product by product or apply one rule to everything. Before you publish you always see what the customer pays and what you earn on each item.',
      },
      {
        title: 'Publish your storefront',
        body: 'Every fork becomes a store under your name, with your logo and your own link. Add your business details, support contact and returns policy — your store is the customer\u2019s point of contact.',
      },
      {
        title: 'Share it anywhere',
        body: 'Post your store link anywhere people follow you. Customers browse, pay and track orders on a storefront built for phones.',
      },
      {
        title: 'Stay up to date',
        body: 'When a supplier updates a repo you forked, the changes flow through to your store — keep an eye on price and stock changes so your margins stay right.',
      },
    ],
  },
  {
    slug: 'orders-and-fulfilment',
    title: 'Orders and fulfilment',
    description: 'Accept, ship and deliver orders — and what sellers see.',
    sections: [
      {
        title: 'One timeline for everyone',
        body: 'Every order moves through the same steps — placed, paid, sent to the supplier, shipped, delivered. The customer, the seller and you all see the same status.',
      },
      {
        title: 'Accept a paid order',
        body: 'Orders reach you only after the customer pays. You get a complete order — items, delivery address and notes — ready to fulfil.',
      },
      {
        title: 'Ship the order',
        body: 'Fulfil the order and mark it shipped. The status update shows immediately for the seller and on the customer\u2019s tracking page.',
      },
      {
        title: 'Mark it delivered',
        body: 'When the order arrives, mark it delivered to close the timeline. A clear record of every order stays in your history.',
      },
      {
        title: 'What sellers see',
        body: 'Sellers see the order, its status and their earnings — nothing else is required of them. The customer sees the seller\u2019s store, their order and its status; they never see your details.',
      },
    ],
  },
  {
    slug: 'wallet-and-payouts',
    title: 'Wallet and payouts',
    description: 'Balances, bank accounts, payout timing and fees.',
    sections: [
      {
        title: 'Collections',
        body: 'Every customer payment lands as a collection in your wallet, with the order and reference attached. Money shows as pending until it is confirmed.',
      },
      {
        title: 'The automatic split',
        body: 'The moment the customer pays, the payment splits: the supplier\u2019s share goes to their wallet, the seller\u2019s earnings go to theirs. Nobody waits on anybody to get paid.',
      },
      {
        title: 'Your balance',
        body: 'The wallet shows your balance, pending amounts and every transaction in one place — a clear record of every collection, split and payout.',
      },
      {
        title: 'Add a bank account',
        body: 'Before your first payout, add the bank account you want to be paid to. Double-check the details — payouts go exactly where the account points.',
      },
      {
        title: 'Request a payout',
        body: 'Withdraw whenever you\u2019re ready. You always review the amount, the fee and the destination before you confirm, and the payout stays pending until the transfer completes.',
      },
      {
        title: 'If a payout fails',
        body: 'A failed payout never loses your money — the amount stays in your wallet and the payout is marked failed, never silently.',
      },
    ],
  },
  {
    slug: 'verification-kyc',
    title: 'Verification (KYC)',
    description: 'Stages, document tips and review times.',
    sections: [
      {
        title: 'Why we verify',
        body: 'Verification confirms who is behind each account. It keeps the marketplace safe for customers, sellers and suppliers, and it\u2019s required before money can move out of a wallet.',
      },
      {
        title: 'The stages',
        body: 'Start verification from your account settings. You\u2019ll be asked for your details, then for supporting documents, then your submission goes into review.',
        list: [
          'Your details — legal name, date of birth and address.',
          'Your documents — a valid ID and, for businesses, registration details.',
          'Review — the team checks everything matches.',
        ],
      },
      {
        title: 'Document tips',
        body: 'Most delays come from documents that can\u2019t be read. Upload clear, uncropped photos, make sure the name on the document matches the name on your account, and check the ID is still in date.',
      },
      {
        title: 'Review times',
        body: 'Reviews are usually quick, but they can take longer when documents need a second look. You\u2019ll be notified as soon as the status changes — approved, or sent back with a note on what to fix.',
      },
      {
        title: 'If you\u2019re sent back',
        body: 'A returned review isn\u2019t a rejection — read the note, fix what it flags and resubmit. Each resubmission goes back into review.',
      },
    ],
  },
  {
    slug: 'organizations-and-roles',
    title: 'Organizations and roles',
    description: 'Share repos with a team; owner, admin and member roles.',
    sections: [
      {
        title: 'What an organization is',
        body: 'An organization lets a team share repos and stores instead of working from one login. Everything the team manages — catalogues, forks, orders, wallets — lives under the organization\u2019s name.',
      },
      {
        title: 'The roles',
        body: 'Every teammate joins with a role that sets what they can do.',
        list: [
          'Owner — full control, including members, settings and payouts.',
          'Admin — manage repos, products and orders, plus day-to-day settings.',
          'Member — work with the repos and orders they\u2019re given access to.',
        ],
      },
      {
        title: 'Invite teammates',
        body: 'Invite people by email from your organization settings and pick the role they join with. You can change a role later as responsibilities shift.',
      },
      {
        title: 'Keep access tight',
        body: 'Give each person the smallest role that covers their work. Keep owner access to the people who should control money and membership — it\u2019s the one role that can do everything.',
      },
    ],
  },
]
