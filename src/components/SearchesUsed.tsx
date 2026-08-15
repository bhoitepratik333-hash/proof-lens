import { useState } from 'react'
import { Search, ChevronDown, ChevronUp } from 'lucide-react'

interface SearchesUsedProps {
  queries: string[]
}

export default function SearchesUsed({ queries }: SearchesUsedProps) {
  const [isOpen, setIsOpen] = useState(false)

  if (!queries || queries.length === 0) return null

  return (
    <div className="rounded-xl border border-border-subtle bg-surface-900/80 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="focus-ring flex w-full items-center justify-between px-4 py-2.5 text-left text-xs font-medium text-text-secondary transition-colors hover:bg-surface-800/60"
      >
        <div className="flex items-center gap-2">
          <Search className="h-3.5 w-3.5 text-accent-400" />
          <span>Searches used</span>
          <span className="rounded-full bg-surface-700 px-2 py-0.5 text-[10px] tabular-nums text-text-muted">
            {queries.length}
          </span>
        </div>

        <div className="flex items-center gap-1 text-text-muted text-[11px]">
          <span>{isOpen ? 'Hide' : 'Show'}</span>
          {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-border-subtle bg-surface-950/60 px-4 py-3">
          <ul className="space-y-1.5 text-xs text-text-secondary">
            {queries.map((q, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-accent-400 shrink-0">•</span>
                <span className="font-mono text-[11px] text-text-primary">"{q}"</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
