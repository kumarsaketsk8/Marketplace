import { useId } from 'react'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marketplace-ink'

export function Button({ children, className = '', type = 'button', ...props }) {
  return <button type={type} className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-marketplace-border bg-marketplace-subtle px-2.5 font-sans text-sm font-medium text-marketplace-ink shadow-[0_1px_2px_rgba(29,29,22,0.05)] ${focus} ${className}`} {...props}>{children}</button>
}

export function StatusPill({ children, tone = 'neutral', className = '' }) {
  const warning = tone === 'warning'
  return <span className={`inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 font-sans text-xs font-medium ${warning ? 'bg-marketplace-warning-bg text-marketplace-warning-ink' : 'border border-marketplace-border bg-marketplace-subtle text-marketplace-ink'} ${className}`}>
    {warning && <span aria-hidden="true" className="size-1.5 rounded-full bg-marketplace-warning-dot" />}{children}
  </span>
}

export function Card({ children, className = '', ...props }) {
  return <div className={`rounded-[18px] border border-marketplace-card-border bg-marketplace-surface p-3 ${className}`} {...props}>{children}</div>
}

export function SearchField({ label = 'Search', className = '', id, ...props }) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  return <div className={`flex h-8 items-center rounded-[10px] border border-marketplace-border bg-marketplace-surface px-2 ${className}`}>
    <label htmlFor={inputId} className="sr-only">{label}</label>
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-marketplace-secondary"><circle cx="7" cy="7" r="5" stroke="currentColor"/><path d="m11 11 3 3" stroke="currentColor" strokeLinecap="round"/></svg>
    <input id={inputId} type="search" placeholder={label} className={`min-w-0 flex-1 bg-transparent px-1.5 font-sans text-sm text-marketplace-ink placeholder:text-marketplace-secondary ${focus}`} {...props} />
  </div>
}

export function SegmentedControl({ options, value, onChange, label }) {
  return <div role="group" aria-label={label} className="inline-flex h-8 items-center gap-1 rounded-lg bg-marketplace-muted p-1">
    {options.map((option) => <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)} className={`h-6 rounded-lg px-1.5 font-sans text-sm font-medium ${focus} ${value === option.value ? 'bg-white text-marketplace-ink shadow-[0_1px_1.5px_rgba(29,29,22,0.1)]' : 'text-marketplace-secondary'}`}>{option.label}</button>)}
  </div>
}
