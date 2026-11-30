import { Check, X } from 'lucide-react'

type Row = { id: string; label: string; old: string; gitshop: string }

export function ComparisonTable({ rows, caption }: { rows: Row[]; caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b-2 border-text">
            <th scope="col" className="py-4 pr-6 caption text-subtle">{'\u00A0'}</th>
            <th scope="col" className="py-4 pr-6 caption text-subtle">The old way</th>
            <th scope="col" className="py-4 caption text-accent">GitShop</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-border">
              <th scope="row" className="py-5 pr-6 font-semibold text-text">{row.label}</th>
              <td className="py-5 pr-6 text-muted">
                <span className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-subtle" aria-hidden="true" />
                  {row.old}
                </span>
              </td>
              <td className="py-5 font-semibold text-text">
                <span className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {row.gitshop}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
