import {
  Search,
  ShieldCheck,
  Info,
  Zap,
} from 'lucide-react'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-surface-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 sm:px-8">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500/15">
            <Search className="h-4 w-4 text-accent-400" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-tight text-text-primary">
              Proof Lens
            </span>
            <span className="hidden text-[11px] text-text-muted sm:inline">
              See the proof behind the claim.
            </span>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="focus-ring hidden items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-surface-700 hover:text-text-primary sm:flex"
          >
            <Info className="h-3.5 w-3.5" />
            How it works
          </button>

          <div className="flex items-center gap-1.5 rounded-full bg-surface-800 px-3 py-1 text-[11px] text-text-muted">
            <ShieldCheck className="h-3 w-3 text-accent-400" />
            <span className="hidden xs:inline">AI-powered</span>
            <Zap className="h-2.5 w-2.5 animate-subtle-pulse text-accent-400" />
          </div>
        </div>
      </div>
    </header>
  )
}
