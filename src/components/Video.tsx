import clsx from 'clsx'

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
