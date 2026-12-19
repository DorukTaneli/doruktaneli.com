import type { MetadataRoute } from 'next'

import { getAllPosts } from '@/lib/posts'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  const latestPostDate = posts[0]?.date

  const entries: Array<{ path: string; lastModified?: string }> = [
    { path: '/' },
    {
      path: '/posts',
      ...(latestPostDate ? { lastModified: latestPostDate } : {}),
    },
    { path: '/projects' },
    { path: '/ai-workflow' },
    ...posts.map(({ slug, date }) => ({
      path: `/posts/${slug}`,
      lastModified: date,
    })),
  ]

  return entries.map(({ path, lastModified }) => ({
    url: new URL(path, siteUrl).href,
    ...(lastModified ? { lastModified } : {}),
  }))
}
