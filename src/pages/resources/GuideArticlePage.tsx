import { Link, Navigate, useLocation } from 'react-router'
import { InlineCta } from '../../components/layout/InlineCta'
import { PageHero } from '../../components/layout/PageHero'
import { Section } from '../../components/layout/Section'
import { guideArticles } from '../../content/guides'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'

export default function GuideArticlePage() {
  const { pathname } = useLocation()
  const article = guideArticles.find((a) => `/guides/${a.slug}` === pathname)
  useDocumentMeta(article?.title ?? 'Guide', article?.description ?? 'GitShop guides.')
  if (!article) return <Navigate to="/guides" replace />
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    url: `https://gitshop.co/guides/${article.slug}`,
    publisher: { '@type': 'Organization', name: 'GitShop', url: 'https://gitshop.co' },
  }
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <PageHero eyebrow="Guides" title={article.title} description={article.description} />
      <Section>
        <div className="max-w-2xl space-y-10">
          {article.sections.map((s) => (
            <div key={s.title}>
              <h2 className="h3">{s.title}</h2>
              <p className="measure mt-3 leading-relaxed text-muted">{s.body}</p>
              {s.list ? (
                <ul className="measure mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted">
                  {s.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : null}
            </div>
          ))}
          <p className="caption text-subtle">
            <Link to="/guides" className="underline">Back to all guides</Link>
          </p>
        </div>
      </Section>
      <InlineCta />
    </>
  )
}
