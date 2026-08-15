import { ArrowRight, Lock } from 'lucide-react'

const MAX_CHARS = 1000

interface ClaimInputProps {
  value: string
  onChange: (value: string) => void
  onAnalyze: () => void
}

export default function ClaimInput({ value, onChange, onAnalyze }: ClaimInputProps) {
  const charCount = value.length
  const isOverLimit = charCount > MAX_CHARS
  const isEmpty = charCount === 0

  return (
    <div className="animate-fade-in-up-delay-2 mx-auto w-full max-w-2xl px-5 sm:px-8">
      <div className="rounded-2xl border border-border-light bg-surface-900 p-1 shadow-lg shadow-black/20 transition-shadow focus-within:shadow-accent-500/8 focus-within:border-accent-500/25">
        {/* Textarea */}
        <textarea
          id="claim-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste a claim you want to verify..."
          rows={4}
          maxLength={MAX_CHARS + 50}
          className="focus-ring w-full resize-none rounded-xl bg-surface-800/60 px-4 py-3.5 text-sm leading-relaxed text-text-primary placeholder:text-text-muted focus:outline-none sm:text-base"
        />

        {/* Bottom bar */}
        <div className="flex items-center justify-between px-3 py-2">
          {/* Char counter */}
          <span
            className={`text-xs tabular-nums transition-colors ${
              isOverLimit
                ? 'text-red-400'
                : charCount > MAX_CHARS * 0.85
                  ? 'text-amber-400'
                  : 'text-text-muted'
            }`}
          >
            {charCount}/{MAX_CHARS}
          </span>

          {/* Analyze button */}
          <button
            id="analyze-btn"
            type="button"
            disabled={isEmpty || isOverLimit}
            onClick={onAnalyze}
            className="focus-ring group flex items-center gap-2 rounded-lg bg-accent-500 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-accent-500/20 transition-all hover:bg-accent-600 hover:shadow-lg hover:shadow-accent-500/25 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:hover:bg-accent-500"
          >
            Analyze Claim
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* Privacy note */}
      <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-text-muted">
        <Lock className="h-3 w-3" />
        <span>Claims are analyzed in real time and are not stored.</span>
      </div>
    </div>
  )
}
