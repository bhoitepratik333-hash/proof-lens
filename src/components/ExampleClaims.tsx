import { MessageSquareQuote } from 'lucide-react'

const EXAMPLES = [
  'Electric vehicles are worse for the environment than petrol cars.',
  'Drinking 8 glasses of water every day is necessary.',
  'AI will replace most software developers.',
]

interface ExampleClaimsProps {
  onSelect: (claim: string) => void
}

export default function ExampleClaims({ onSelect }: ExampleClaimsProps) {
  return (
    <section className="animate-fade-in-up-delay-3 mx-auto w-full max-w-2xl px-5 pt-10 pb-20 sm:px-8">
      <p className="mb-3 text-center text-xs font-medium uppercase tracking-widest text-text-muted">
        Or try an example
      </p>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {EXAMPLES.map((claim) => (
          <button
            key={claim}
            type="button"
            onClick={() => onSelect(claim)}
            className="focus-ring group flex items-start gap-2.5 rounded-xl border border-border-subtle bg-surface-900 px-4 py-3 text-left text-sm leading-snug text-text-secondary transition-all hover:border-accent-500/20 hover:bg-surface-800 hover:text-text-primary"
          >
            <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0 text-text-muted transition-colors group-hover:text-accent-400" />
            <span>{claim}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
