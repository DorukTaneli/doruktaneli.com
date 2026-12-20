function ChevronRightIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M6.75 5.75 9.25 8l-2.5 2.25"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Transcript({
  children,
  title = 'Transcript',
}: {
  children: React.ReactNode
  title?: string
}) {
  return (
    <details className="group not-prose mt-8 rounded-2xl border border-zinc-100 px-5 py-4 dark:border-zinc-700/40">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-zinc-800 select-none dark:text-zinc-200 [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <ChevronRightIcon className="h-4 w-4 stroke-zinc-400 transition-transform duration-150 group-open:rotate-90 dark:stroke-zinc-500" />
      </summary>
      <div className="mt-4 space-y-4 border-t border-zinc-100 pt-4 text-sm leading-relaxed text-zinc-600 dark:border-zinc-700/40 dark:text-zinc-400">
        {children}
      </div>
    </details>
  )
}
