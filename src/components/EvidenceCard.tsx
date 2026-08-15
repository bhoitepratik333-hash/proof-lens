import type { EvidenceItem } from '../types/analysis'
import { ExternalLink } from 'lucide-react'

interface EvidenceCardProps {
  item: EvidenceItem
}

const CREDIBILITY_STYLES: Record<string, { dot: string; label: string }> = {
  high:   { dot: 'bg-emerald-400', label: 'High credibility' },
  medium: { dot: 'bg-amber-400',   label: 'Medium credibility' },
  low:    { dot: 'bg-red-400',     label: 'Low credibility' },
}

export default function EvidenceCard({ item }: EvidenceCardProps) {
  const normalizedKey = (item.credibility || 'medium').toString().toLowerCase()
  const cred = CREDIBILITY_STYLES[normalizedKey] || CREDIBILITY_STYLES.medium

  return (
    <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-900 p-4 transition-colors hover:border-border-light">
      <div>
        <h4 className="mb-1.5 text-sm font-semibold leading-snug text-text-primary">
          {item.title}
        </h4>

        <p className="mb-3 text-xs leading-relaxed text-text-secondary">
          {item.summary}
        </p>
      </div>

      {/* Footer meta */}
      <div className="mt-2 pt-2 border-t border-border-subtle/60 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-[11px] text-text-muted">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-medium text-text-secondary">{item.sourceName}</span>
          <span className="rounded bg-surface-700 px-1.5 py-0.5 text-[10px]">
            {item.sourceType}
          </span>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          {item.sourceUrl && (
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring flex items-center gap-1 text-[11px] font-medium text-accent-400 hover:underline"
              title="View original web source"
            >
              <span>View source</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}

          <span className="flex items-center gap-1" title={cred.label}>
            <span className={`inline-block h-1.5 w-1.5 rounded-full ${cred.dot}`} />
            <span className="text-[10px] text-text-muted">{cred.label}</span>
          </span>
        </div>
      </div>
    </div>
  )
}
