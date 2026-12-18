import type { MetadataRoute } from 'next'

import { getAllArticles } from '@/lib/articles'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles()
  const paths = [
    '/',
    '/articles',
    '/projects',
    '/ai-workflow',
    ...articles.map(({ slug }) => `/articles/${slug}`),
  ]

  return paths.map((path) => ({
    url: new URL(path, process.env.NEXT_PUBLIC_SITE_URL).href,
  }))
}
