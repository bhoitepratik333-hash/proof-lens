import type { EvidenceItem, EvidenceStance } from '../types/analysis'
import EvidenceCard from './EvidenceCard'
import { ThumbsUp, ThumbsDown } from 'lucide-react'

interface EvidenceSectionProps {
  stance: EvidenceStance
  items: EvidenceItem[]
}

const CONFIG: Record<EvidenceStance, { title: string; accent: string; Icon: typeof ThumbsUp }> = {
  supporting:    { title: 'Supporting Evidence',     accent: 'text-emerald-400', Icon: ThumbsUp },
  contradicting: { title: 'Contradicting Evidence',  accent: 'text-red-400',     Icon: ThumbsDown },
}

export default function EvidenceSection({ stance, items }: EvidenceSectionProps) {
  const { title, accent, Icon } = CONFIG[stance]

  if (items.length === 0) return null

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <Icon className={`h-4 w-4 ${accent}`} />
        <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
        <span className="rounded-full bg-surface-700 px-2 py-0.5 text-[10px] tabular-nums text-text-muted">
          {items.length}
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <EvidenceCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
