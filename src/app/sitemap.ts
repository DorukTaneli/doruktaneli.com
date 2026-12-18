import type { MetadataRoute } from 'next'

import { getAllArticles } from '@/lib/articles'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  const latestArticleDate = articles[0]?.date

  const entries: Array<{ path: string; lastModified?: string }> = [
    { path: '/' },
    {
      path: '/articles',
      ...(latestArticleDate ? { lastModified: latestArticleDate } : {}),
    },
    { path: '/projects' },
    { path: '/ai-workflow' },
    ...articles.map(({ slug, date }) => ({
      path: `/articles/${slug}`,
      lastModified: date,
    })),
  ]

  return entries.map(({ path, lastModified }) => ({
    url: new URL(path, siteUrl).href,
    ...(lastModified ? { lastModified } : {}),
  }))
}
