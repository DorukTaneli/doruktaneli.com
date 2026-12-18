import type { Metadata } from 'next'

import avatarImage from '@/images/avatar.jpg'
import type { Article } from '@/lib/articles'

export const siteName = 'Doruk Taneli'

export const siteMetadataBase = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : undefined

export const rssAlternates: NonNullable<Metadata['alternates']>['types'] = {
  'application/rss+xml': '/feed.xml',
}

export const defaultOpenGraph: NonNullable<Metadata['openGraph']> = {
  type: 'website',
  siteName,
  locale: 'en_US',
  images: [
    {
      url: avatarImage.src,
      width: avatarImage.width,
      height: avatarImage.height,
      alt: siteName,
    },
  ],
}

export function createPageMetadata({
  path,
  title,
  description,
}: {
  path: string
  title?: Metadata['title']
  description?: string
}): Metadata {
  return {
    ...(title !== undefined ? { title } : {}),
    ...(description !== undefined ? { description } : {}),
    alternates: {
      canonical: path,
      types: rssAlternates,
    },
    openGraph: {
      ...defaultOpenGraph,
      url: path,
    },
  }
}

export function createArticleMetadata(
  slug: string,
  article: Article,
): Metadata {
  const path = `/articles/${slug}`
  return {
    title: article.title,
    description: article.description,
    authors: [{ name: article.author }],
    alternates: {
      canonical: path,
      types: rssAlternates,
    },
    openGraph: {
      ...defaultOpenGraph,
      type: 'article',
      url: path,
      publishedTime: article.date,
    },
  }
}
