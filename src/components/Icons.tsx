type IconProps = { className?: string }

export function ArrowRight({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}

export function ArrowUpRight({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}

export function ArrowDown({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M8 2v11.5M3.5 9 8 13.5 12.5 9" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}

/** Arrow that leaves to the right and re-enters from the left when its `group` link is hovered or focused. */
export function ArrowSwap() {
  const arrow = 'size-4 transition-[translate] duration-500 ease-editorial'
  return (
    <span className="relative flex size-4 overflow-hidden" aria-hidden="true">
      <ArrowRight className={`${arrow} group-hover:translate-x-[130%] group-focus-visible:translate-x-[130%]`} />
      <ArrowRight
        className={`${arrow} absolute inset-0 -translate-x-[130%] group-hover:translate-x-0 group-focus-visible:translate-x-0`}
      />
    </span>
  )
}
