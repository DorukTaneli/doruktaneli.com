import clsx from 'clsx'

export function VideoJsonLd({
  title,
  description,
  author,
  date,
  src,
  poster,
  durationIso,
  transcript,
}: {
  title: string
  description: string
  author: string
  date: string
  src: string
  poster: string
  durationIso: string
  transcript: string
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  const rootUrl = siteUrl ? new URL('/', siteUrl).href : undefined
  const resolveUrl = (path: string) =>
    siteUrl ? new URL(path, siteUrl).href : path

  const uploadDate = /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? `${date}T00:00:00Z`
    : date

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: title,
    description,
    thumbnailUrl: resolveUrl(poster),
    contentUrl: resolveUrl(src),
    uploadDate,
    duration: durationIso,
    transcript,
    author: {
      '@type': 'Person',
      ...(rootUrl ? { '@id': `${rootUrl}#person`, url: rootUrl } : {}),
      name: author,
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

export function Video({
  src,
  poster,
  title,
  aspect = 'landscape',
  className,
}: {
  src: string
  poster?: string
  title?: string
  aspect?: 'landscape' | 'portrait'
  className?: string
}) {
  return (
    <div
      className={clsx(
        'not-prose my-6 overflow-hidden rounded-2xl bg-zinc-950 shadow-lg ring-1 ring-zinc-900/10 dark:ring-white/10',
        aspect === 'portrait'
          ? 'aspect-9/16 w-full max-w-[min(24rem,calc(68vh*9/16))]'
          : 'aspect-video w-full',
        className,
      )}
    >
      <video
        controls
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={title}
        className="h-full w-full object-contain"
      >
        <source src={src} type="video/mp4" />
        <p className="p-4 text-sm text-zinc-300">
          Your browser does not support embedded video.{' '}
          <a href={src} className="underline">
            Watch the video directly
          </a>
          .
        </p>
      </video>
    </div>
  )
}
