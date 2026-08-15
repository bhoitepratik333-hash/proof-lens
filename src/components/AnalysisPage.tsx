import type { AnalysisResult } from '../types/analysis'
import VerdictCard from './VerdictCard'
import EvidenceSection from './EvidenceSection'
import KeyTakeaway from './KeyTakeaway'
import SourcesSection from './SourcesSection'
import SearchesUsed from './SearchesUsed'
import { ArrowLeft, Share2, CheckCircle2 } from 'lucide-react'

interface AnalysisPageProps {
  result: AnalysisResult
  onNewAnalysis: () => void
}

export default function AnalysisPage({ result, onNewAnalysis }: AnalysisPageProps) {
  const supporting = result.evidence.filter((e) => e.stance === 'supporting')
  const contradicting = result.evidence.filter((e) => e.stance === 'contradicting')

  return (
    <div className="animate-fade-in-up mx-auto max-w-3xl px-5 pt-8 pb-20 sm:px-8 sm:pt-12">
      {/* ── Top bar ── */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onNewAnalysis}
          className="focus-ring flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-800 hover:text-text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          New Analysis
        </button>

        <button
          type="button"
          className="focus-ring flex items-center gap-2 rounded-lg border border-border-subtle px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:border-border-light hover:text-text-secondary"
        >
          <Share2 className="h-3.5 w-3.5" />
          Share Result
        </button>
      </div>

      {/* ── Header ── */}
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Analysis Complete
        </div>
        <blockquote className="border-l-2 border-surface-600 pl-4 text-lg font-medium leading-snug text-text-primary sm:text-xl">
          "{result.claim}"
        </blockquote>
      </div>

      {/* ── Searches Used (Grounding Transparency) ── */}
      {result.searchesUsed && result.searchesUsed.length > 0 && (
        <div className="mb-8">
          <SearchesUsed queries={result.searchesUsed} />
        </div>
      )}

      {/* ── Verdict ── */}
      <div className="mb-10">
        <VerdictCard
          verdict={result.verdict}
          confidence={result.confidence}
          explanation={result.explanation}
        />
      </div>

      {/* ── Evidence ── */}
      <div className="mb-10 space-y-8">
        <EvidenceSection stance="supporting" items={supporting} />
        <EvidenceSection stance="contradicting" items={contradicting} />
      </div>

      {/* ── Key Takeaway ── */}
      <div className="mb-10">
        <KeyTakeaway text={result.keyTakeaway} />
      </div>

      {/* ── Sources ── */}
      <SourcesSection
        sources={result.sources}
        groundedWithSearch={result.groundedWithSearch}
      />
    </div>
  )
}
