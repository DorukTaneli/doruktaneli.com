import { useId } from 'react'
import clsx from 'clsx'

export function Section({
  title,
  compact = false,
  children,
}: {
  title: string
  compact?: boolean
  children: React.ReactNode
}) {
  let id = useId()

  return (
    <section
      aria-labelledby={id}
      className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40"
    >
      <div
        className={clsx(
          'grid max-w-3xl grid-cols-1 items-baseline',
          compact
            ? 'gap-x-6 gap-y-2 sm:grid-cols-[8rem_1fr]'
            : 'gap-y-8 md:grid-cols-4',
        )}
      >
        <h2
          id={id}
          className="text-sm font-semibold text-zinc-800 dark:text-zinc-100"
        >
          {title}
        </h2>
        <div className={compact ? undefined : 'md:col-span-3'}>{children}</div>
      </div>
    </section>
  )
}
