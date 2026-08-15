import type { VerdictLabel } from '../types/analysis'
import ConfidenceScore from './ConfidenceScore'
import { AlertTriangle, CheckCircle, XCircle, HelpCircle, ShieldCheck, ShieldAlert } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface VerdictCardProps {
  verdict: VerdictLabel
  confidence: number
  explanation: string
}

interface VerdictStyle {
  bg: string
  border: string
  badge: string
  badgeText: string
  Icon: LucideIcon
}

const VERDICT_STYLES: Record<string, VerdictStyle> = {
  'Likely True': {
    bg: 'bg-emerald-500/5',
    border: 'border-emerald-500/20',
    badge: 'bg-emerald-500/15',
    badgeText: 'text-emerald-400',
    Icon: CheckCircle,
  },
  True: {
    bg: 'bg-emerald-500/5',
    border: 'border-emerald-500/20',
    badge: 'bg-emerald-500/15',
    badgeText: 'text-emerald-400',
    Icon: CheckCircle,
  },
  'Mostly True': {
    bg: 'bg-emerald-500/5',
    border: 'border-emerald-500/15',
    badge: 'bg-emerald-500/15',
    badgeText: 'text-emerald-300',
    Icon: ShieldCheck,
  },
  Misleading: {
    bg: 'bg-amber-500/5',
    border: 'border-amber-500/15',
    badge: 'bg-amber-500/15',
    badgeText: 'text-amber-400',
    Icon: AlertTriangle,
  },
  'Likely False': {
    bg: 'bg-red-500/5',
    border: 'border-red-500/20',
    badge: 'bg-red-500/15',
    badgeText: 'text-red-400',
    Icon: XCircle,
  },
  'Mostly False': {
    bg: 'bg-red-500/5',
    border: 'border-red-500/15',
    badge: 'bg-red-500/15',
    badgeText: 'text-red-400',
    Icon: ShieldAlert,
  },
  False: {
    bg: 'bg-red-500/5',
    border: 'border-red-500/20',
    badge: 'bg-red-500/15',
    badgeText: 'text-red-400',
    Icon: XCircle,
  },
  'Not Enough Evidence': {
    bg: 'bg-slate-500/5',
    border: 'border-slate-500/15',
    badge: 'bg-slate-500/15',
    badgeText: 'text-slate-400',
    Icon: HelpCircle,
  },
  Unverifiable: {
    bg: 'bg-slate-500/5',
    border: 'border-slate-500/15',
    badge: 'bg-slate-500/15',
    badgeText: 'text-slate-400',
    Icon: HelpCircle,
  },
}

export default function VerdictCard({ verdict, confidence, explanation }: VerdictCardProps) {
  const style = VERDICT_STYLES[verdict] ?? VERDICT_STYLES['Unverifiable']
  const { Icon } = style

  return (
    <div
      className={`animate-fade-in-up rounded-2xl border ${style.border} ${style.bg} p-6 sm:p-8`}
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8">
        {/* Confidence ring */}
        <div className="shrink-0">
          <ConfidenceScore confidence={confidence} verdict={verdict} />
        </div>

        {/* Verdict + explanation */}
        <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-widest text-text-muted">
              Verdict
            </span>
          </div>

          <div
            className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold ${style.badge} ${style.badgeText}`}
          >
            <Icon className="h-4 w-4" />
            {verdict}
          </div>

          <p className="text-sm leading-relaxed text-text-secondary">
            {explanation}
          </p>
        </div>
      </div>
    </div>
  )
}
