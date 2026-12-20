import type { Metadata } from 'next'

import avatarImage from '@/images/avatar.jpg'
import type { Post } from '@/lib/posts'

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

export function createPostMetadata(
  slug: string,
  post: Post,
  options?: {
    image?: {
      url: string
      width?: number
      height?: number
      alt?: string
    }
  },
): Metadata {
  const path = `/posts/${slug}`
  const description = post.seoDescription ?? post.description
  const isLandscapeImage =
    options?.image?.width !== undefined &&
    options?.image?.height !== undefined &&
    options.image.width > options.image.height
  return {
    title: post.title,
    description,
    authors: [{ name: post.author }],
    alternates: {
      canonical: path,
      types: rssAlternates,
    },
    openGraph: {
      ...defaultOpenGraph,
      type: 'article',
      url: path,
      publishedTime: post.date,
      ...(options?.image ? { images: [options.image] } : {}),
    },
    ...(isLandscapeImage ? { twitter: { card: 'summary_large_image' } } : {}),
  }
}
