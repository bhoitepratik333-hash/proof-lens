import type { VerdictLabel } from '../types/analysis'

interface ConfidenceScoreProps {
  confidence: number
  verdict: VerdictLabel
}

const VERDICT_COLORS: Record<string, string> = {
  'Likely True':          '#34d399',
  True:                  '#34d399',
  'Mostly True':         '#6ee7b7',
  Misleading:            '#fbbf24',
  'Likely False':        '#ef4444',
  'Mostly False':        '#f87171',
  False:                 '#ef4444',
  'Not Enough Evidence': '#94a3b8',
  Unverifiable:          '#94a3b8',
}

export default function ConfidenceScore({ confidence, verdict }: ConfidenceScoreProps) {
  const color = VERDICT_COLORS[verdict] ?? '#6c8aff'
  const radius = 40
  const circumference = 2 * Math.PI * radius
  const filled = (confidence / 100) * circumference
  const gap = circumference - filled

  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg
        width="100"
        height="100"
        viewBox="0 0 100 100"
        className="confidence-ring -rotate-90"
      >
        {/* Track */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="var(--color-surface-700)"
          strokeWidth="6"
        />
        {/* Filled arc */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${gap}`}
          className="transition-all duration-1000 ease-out"
        />
      </svg>

      {/* Percentage label overlaid in the center */}
      <div className="relative -mt-[68px] mb-[18px] flex flex-col items-center">
        <span className="text-2xl font-bold tabular-nums text-text-primary">
          {confidence}%
        </span>
        <span className="text-[10px] uppercase tracking-wider text-text-muted">
          Confidence
        </span>
      </div>
    </div>
  )
}
