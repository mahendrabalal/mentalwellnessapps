import type { GetServerSideProps } from 'next'
import glossaryData from '@/data/glossary.json'
import { fetchArticleSitemapEntries } from '@/lib/cms/articleService'
import { SITE_URL } from '@/lib/seo'

const INDEXABLE_PAGE_PATHS = [
  '/',
  '/about',
  '/blog',
  '/contact',
  '/crisis-support',
  '/crisis/support',
  '/directory',
  '/documentation',
  '/features',
  '/free-trial',
  '/glossary',
  '/grounding/54321-grounding-script',
  '/help',
  '/hipaa-notice',
  '/medical-disclaimer',
  '/premium/features',
  '/pricing',
  '/privacy',
  '/support',
  '/support/affordable-mental-health-care',
  '/support/balanced-mental-wellness',
  '/support/combat-loneliness-isolation',
  '/support/emotional-exhaustion-burnout',
  '/support/emotional-regulation-skills',
  '/support/insight-mental-wellness',
  '/support/managing-anxiety-naturally',
  '/support/meditation-consistency',
  '/support/mindfulness-for-beginners',
  '/support/overcome-mental-health-stigma',
  '/support/realistic-mental-health-expectations',
  '/support/relationships-mental-health',
  '/support/sleep-mental-health',
  '/support/trauma-recovery',
  '/support/world-teen-mental-wellness-day',
  '/terms',
  '/tools/anxiety-relief',
  '/tools/burnout-assessment',
  '/tools/depression-screening',
  '/tools/emotional-exhaustion-recovery',
  '/tools/emotional-regulation',
  '/tools/free-mental-health-tools',
  '/tools/loneliness-assessment',
  '/tools/meditation-tracker',
  '/tools/mindfulness',
  '/tools/recovery-timeline',
  '/tools/stigma-assessment',
  '/tools/stress-management-techniques',
  '/tools/substance-screening',
  '/tools/therapy-cost-calculator',
] as const

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function formatLastModified(value?: string | null): string | null {
  if (!value) return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  let articleEntries: Array<{ slug: string; lastModified?: string | null }> = []

  try {
    articleEntries = await fetchArticleSitemapEntries()
  } catch (error) {
    // Keep the sitemap available if Sanity is temporarily unavailable.
    console.error('[sitemap] Could not fetch published article URLs:', error)
  }

  const entries = [
    ...INDEXABLE_PAGE_PATHS.map((path) => ({ path })),
    ...glossaryData.map((term) => ({ path: `/glossary/${term.slug}` })),
    ...articleEntries.map((article) => ({
      path: `/blog/${encodeURIComponent(article.slug)}`,
      lastModified: article.lastModified,
    })),
  ]

  const urls = entries.map(({ path, lastModified }) => {
    const location = escapeXml(new URL(path, `${SITE_URL}/`).toString())
    const formattedLastModified = formatLastModified(lastModified)
    const lastModifiedTag = formattedLastModified
      ? `<lastmod>${formattedLastModified}</lastmod>`
      : ''

    return `<url><loc>${location}</loc>${lastModifiedTag}</url>`
  })

  res.setHeader('Content-Type', 'application/xml; charset=utf-8')
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')
  res.statusCode = 200
  res.write(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`
  )
  res.end()

  return { props: {} }
}

export default function SitemapXmlPage() {
  return null
}
