import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navigation from '@/components/ui/Navigation'
import ArticleView from '@/components/deepdive/ArticleView'
import { DEEP_DIVE_ARTICLES } from '@/lib/deep-dive-content'
import type { Metadata } from 'next'

export function generateStaticParams() {
  return DEEP_DIVE_ARTICLES.map(a => ({ slug: a.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = DEEP_DIVE_ARTICLES.find(a => a.slug === params.slug)
  if (!article) return {}
  const title = `${article.title}｜事実！今の流行を調べてみた｜生活お金ナビ`
  const description = article.background.slice(0, 100)
  return {
    title,
    description,
    alternates: { canonical: `/deep-dive/${article.slug}` },
    openGraph: { type: 'article', title, description, url: `/deep-dive/${article.slug}`, images: ['/og-image.png'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
  }
}

const SITE_URL = 'https://seikatsu-okane-navi.vercel.app'

export default function DeepDiveArticlePage({ params }: { params: { slug: string } }) {
  const article = DEEP_DIVE_ARTICLES.find(a => a.slug === params.slug)
  if (!article) notFound()

  const url = `${SITE_URL}/deep-dive/${article.slug}`
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.background.slice(0, 150),
    datePublished: article.published,
    dateModified: article.updated ?? article.published,
    image: `${SITE_URL}/og-image.png`,
    author: { '@type': 'Organization', name: '生活お金ナビ編集部', url: SITE_URL },
    publisher: { '@type': 'Organization', name: '生活お金ナビ', url: SITE_URL },
    mainEntityOfPage: url,
    keywords: article.tags.join(', '),
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '深掘り記事', item: `${SITE_URL}/deep-dive` },
      { '@type': 'ListItem', position: 3, name: article.title, item: url },
    ],
  }
  const shareText = encodeURIComponent(article.title)
  const shareUrl = encodeURIComponent(url)
  const others = DEEP_DIVE_ARTICLES.filter(a => a.slug !== article.slug)
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, 3)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navigation />
      <main className="max-w-2xl mx-auto px-4 py-8 pb-24 sm:pb-10">
        <Link href="/deep-dive" className="text-sm text-primary font-bold mb-4 inline-block">
          ← 一覧に戻る
        </Link>
        <ArticleView article={article} />

        <div className="flex gap-2 justify-center mt-5">
          <a
            href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-white bg-gray-800 rounded-full px-4 py-2"
          >
            Xでシェア
          </a>
          <a
            href={`https://social-plugins.line.me/lineit/share?url=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-white bg-primary rounded-full px-4 py-2"
          >
            LINEで送る
          </a>
        </div>

        <section className="mt-8">
          <h2 className="text-sm font-bold text-gray-600 mb-3">あわせて読みたい</h2>
          <ul className="space-y-2">
            {others.map(o => (
              <li key={o.slug}>
                <Link href={`/deep-dive/${o.slug}`} className="block bg-white rounded-xl p-3 shadow-sm text-sm font-bold text-gray-700">
                  {o.emoji} {o.title}
                </Link>
              </li>
            ))}
          </ul>
          <a href="/" className="block text-center text-sm font-bold text-primary mt-5">
            💚 年収と家族構成でお得額を診断する →
          </a>
        </section>
      </main>
    </>
  )
}
