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
        'relative z-10 aspect-9/16 w-[76px] flex-none overflow-hidden rounded-lg bg-zinc-900 shadow-sm ring-1 ring-zinc-900/10 dark:ring-white/10',
        compactOnDesktop ? 'md:-my-2.5 md:w-[68px]' : 'sm:-my-2 sm:w-[84px]',
      )}
    >
      <Image src={src} alt={alt} fill sizes="84px" className="object-cover" />
      {isVideo && (
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-zinc-950/85 px-2 py-[3px] text-[10.5px] leading-none font-semibold whitespace-nowrap text-white tabular-nums shadow-sm ring-1 ring-white/25 backdrop-blur-xs"
        >
          <PlayIcon className="h-2.5 w-2.5 flex-none fill-white" />
          {duration && <span>{duration}</span>}
        </span>
      )}
    </div>
  )
}
