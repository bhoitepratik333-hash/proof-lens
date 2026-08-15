import type { SourceItem } from '../types/analysis'
import SourceCard from './SourceCard'
import { BookMarked, Globe2 } from 'lucide-react'

interface SourcesSectionProps {
  sources: SourceItem[]
  groundedWithSearch?: boolean
}

export default function SourcesSection({ sources, groundedWithSearch }: SourcesSectionProps) {
  if (sources.length === 0) return null

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookMarked className="h-4 w-4 text-text-muted" />
          <h3 className="text-sm font-semibold text-text-primary">Sources Examined</h3>
          <span className="rounded-full bg-surface-700 px-2 py-0.5 text-[10px] tabular-nums text-text-muted">
            {sources.length}
          </span>
        </div>

        {groundedWithSearch && (
          <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400 border border-emerald-500/20">
            <Globe2 className="h-3 w-3" />
            <span>Verified against live web sources</span>
          </div>
        )}
      </div>

      <div className="grid gap-2">
        {sources.map((source) => (
          <SourceCard key={source.id} source={source} />
        ))}
      </div>
    </div>
  )
}
