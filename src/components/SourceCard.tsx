import type { SourceItem } from '../types/analysis'
import { ExternalLink } from 'lucide-react'

interface SourceCardProps {
  source: SourceItem
}

export default function SourceCard({ source }: SourceCardProps) {
  const formattedDate = source.date && !isNaN(new Date(source.date).getTime())
    ? new Date(source.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Recent'

  const content = (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-border-subtle bg-surface-900 px-4 py-3 transition-colors hover:border-border-light hover:bg-surface-800/60">
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-medium text-text-primary">
          {source.title}
        </h4>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-text-muted">
          <span className="font-medium text-text-secondary">{source.publisher}</span>
          <span>·</span>
          <span>{formattedDate}</span>
          <span className="rounded bg-surface-700 px-1.5 py-0.5 text-[10px]">
            {source.sourceType}
          </span>
        </div>
      </div>

      <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-text-muted group-hover:text-accent-400 transition-colors" />
    </div>
  )

  if (source.url) {
    return (
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block focus-ring rounded-xl focus:outline-none"
        title={`Open ${source.title} in a new tab`}
      >
        {content}
      </a>
    )
  }

  return content
}
