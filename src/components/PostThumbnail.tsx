import Image from 'next/image'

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
}: {
  src: string
  alt: string
  isVideo?: boolean
}) {
  return (
    <div className="relative z-10 aspect-9/16 w-[68px] flex-none overflow-hidden rounded-lg bg-zinc-900 shadow-sm ring-1 ring-zinc-900/10 dark:ring-white/10">
      <Image src={src} alt={alt} fill sizes="68px" className="object-cover" />
      {isVideo && (
        <span
          aria-hidden="true"
          className="absolute right-1.5 bottom-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900/75 ring-1 ring-white/35 backdrop-blur-xs"
        >
          <PlayIcon className="ml-0.5 h-2.5 w-2.5 fill-white" />
        </span>
      )}
    </div>
  )
}
