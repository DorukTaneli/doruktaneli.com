import Image from 'next/image'
import clsx from 'clsx'

function PlayIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...props}>
      <path d="M4.5 3.25v9.5L12.75 8 4.5 3.25Z" />
    </svg>
  )
}

export function PostThumbnail({
  src,
  alt,
  isVideo = false,
  duration,
  compactOnDesktop = false,
}: {
  src: string
  alt: string
  isVideo?: boolean
  duration?: string
  compactOnDesktop?: boolean
}) {
  return (
    <div
      className={clsx(
        'relative z-10 aspect-9/16 w-[68px] flex-none overflow-hidden rounded-lg bg-zinc-900 shadow-sm ring-1 ring-zinc-900/10 dark:ring-white/10',
        compactOnDesktop && 'md:w-[56px]',
      )}
    >
      <Image src={src} alt={alt} fill sizes="68px" className="object-cover" />
      {isVideo && (
        <span
          aria-hidden="true"
          className={clsx(
            'absolute bottom-1.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-zinc-950/85 px-1.5 py-0.5 text-[9.5px] leading-none font-semibold whitespace-nowrap text-white shadow-sm ring-1 ring-white/40 backdrop-blur-xs',
            compactOnDesktop && 'md:bottom-1 md:px-1.25 md:text-[8.5px]',
          )}
        >
          <PlayIcon className="h-2 w-2 flex-none fill-white" />
          {duration && <span>{duration}</span>}
        </span>
      )}
    </div>
  )
}
