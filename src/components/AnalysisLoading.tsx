import { useEffect, useState } from 'react'
import { Search, BookOpen, Scale } from 'lucide-react'

const STAGES = [
  { icon: Search,   label: 'Understanding claim' },
  { icon: BookOpen,  label: 'Examining evidence' },
  { icon: Scale,     label: 'Comparing sources' },
]

export default function AnalysisLoading() {
  const [activeStage, setActiveStage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStage((prev) => Math.min(prev + 1, STAGES.length - 1))
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5">
      {/* Spinner ring */}
      <div className="relative mb-8">
        <div className="h-16 w-16 rounded-full border-2 border-surface-700" />
        <div className="loading-spinner absolute inset-0 h-16 w-16 rounded-full border-2 border-transparent border-t-accent-400" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Search className="h-5 w-5 text-accent-400" />
        </div>
      </div>

      <p className="mb-8 text-lg font-semibold text-text-primary">
        Investigating the claim…
      </p>

      {/* Stage indicators */}
      <div className="flex flex-col gap-3">
        {STAGES.map((stage, i) => {
          const Icon = stage.icon
          const isActive = i === activeStage
          const isDone = i < activeStage
          return (
            <div
              key={stage.label}
              className={`flex items-center gap-3 rounded-lg px-4 py-2 text-sm transition-all duration-300 ${
                isActive
                  ? 'bg-accent-500/10 text-accent-400'
                  : isDone
                    ? 'text-text-secondary'
                    : 'text-text-muted'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'animate-subtle-pulse' : ''}`} />
              <span>{stage.label}</span>
              {isDone && (
                <span className="ml-auto text-xs text-green-400">✓</span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
