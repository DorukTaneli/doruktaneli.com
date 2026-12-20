import { siteMetadataBase } from '@/lib/metadata'
import { type Post } from '@/lib/posts'

export function PostJsonLd({
  slug,
  post,
  image,
}: {
  slug: string
  post: Post
  image?: string
}) {
  const siteUrl = siteMetadataBase
    ? new URL('/', siteMetadataBase).href
    : undefined
  const personId = siteUrl ? `${siteUrl}#person` : undefined
  const postUrl = siteMetadataBase
    ? new URL(`/posts/${slug}`, siteMetadataBase).href
    : undefined
  const imageUrl =
    image && siteMetadataBase
      ? new URL(image, siteMetadataBase).href
      : image && /^https?:\/\//.test(image)
        ? image
        : undefined

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription ?? post.description,
    datePublished: post.date,
    ...(postUrl ? { url: postUrl, mainEntityOfPage: postUrl } : {}),
    ...(imageUrl ? { image: imageUrl } : {}),
    author: {
      '@type': 'Person',
      ...(personId ? { '@id': personId } : {}),
      name: post.author,
      ...(siteUrl ? { url: siteUrl } : {}),
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  )
}
