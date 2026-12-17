import Image, { type ImageProps } from 'next/image'
import clsx from 'clsx'

type LogoTileProps =
  | {
      logo: ImageProps['src']
      variant?: 'fullBleed' | 'themed'
      className?: string
    }
  | { icon: string }

export function LogoTile(props: LogoTileProps) {
  return (
    <div
      className={clsx(
        'relative z-10 mt-0.5 flex h-11 w-11 flex-none items-center justify-center overflow-hidden rounded-lg bg-white p-1.5 shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/10 dark:ring-white/10',
        ('icon' in props || props.variant === 'themed') && 'dark:bg-zinc-800',
        'variant' in props &&
          props.variant === 'fullBleed' &&
          'bg-transparent! p-0! shadow-none! ring-0! outline-0!',
      )}
    >
      {'icon' in props ? (
        <span aria-hidden="true" className="-translate-y-[1.5px] text-2xl">
          {props.icon}
        </span>
      ) : (
        <Image
          src={props.logo}
          alt=""
          sizes="44px"
          className={clsx('h-full w-full object-contain', props.className)}
        />
      )}
    </div>
  )
}
