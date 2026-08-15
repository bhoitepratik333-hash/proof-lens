import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react'

interface AnalysisErrorProps {
  message: string
  onRetry: () => void
  onNewAnalysis: () => void
}

export default function AnalysisError({ message, onRetry, onNewAnalysis }: AnalysisErrorProps) {
  return (
    <div className="animate-fade-in-up mx-auto max-w-xl px-5 pt-16 pb-20 text-center sm:px-8">
      <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400">
        <AlertCircle className="h-7 w-7" />
      </div>

      <h2 className="mb-2 text-xl font-bold text-text-primary sm:text-2xl">
        We couldn't analyze this claim right now
      </h2>

      <p className="mb-8 text-sm leading-relaxed text-text-secondary sm:text-base">
        {message || 'An unexpected error occurred while processing your request. Please try again.'}
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="focus-ring flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent-500/20 transition-all hover:bg-accent-600 active:scale-[0.98]"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>

        <button
          type="button"
          onClick={onNewAnalysis}
          className="focus-ring flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-900 px-5 py-2.5 text-sm font-medium text-text-secondary transition-all hover:border-border-light hover:text-text-primary active:scale-[0.98]"
        >
          <ArrowLeft className="h-4 w-4" />
          Start New Analysis
        </button>
      </div>
    </div>
  )
}
