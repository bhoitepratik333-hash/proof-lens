/* ── Backend analysis types ──
   Kept clean and independent from the frontend. */

export type VerdictLabel =
  | 'Likely True'
  | 'Misleading'
  | 'Likely False'
  | 'Not Enough Evidence'

export type SourceType =
  | 'Research Paper'
  | 'News Article'
  | 'Industry Report'
  | 'Government Data'
  | 'Expert Opinion'
  | 'Web Source'
  | 'Organization'
  | 'Other'

export type Credibility = 'High' | 'Medium' | 'Low'

export interface EvidenceItem {
  title: string
  summary: string
  sourceName: string
  sourceType: string
  credibility: Credibility
  sourceUrl?: string
}

export interface SourceItem {
  id: string
  title: string
  publisher: string
  date: string
  sourceType: string
  url: string
}

export interface AnalysisResult {
  claim: string
  verdict: VerdictLabel
  confidence: number
  explanation: string
  supportingEvidence: EvidenceItem[]
  contradictingEvidence: EvidenceItem[]
  keyTakeaway: string
  sources: SourceItem[]
  searchesUsed?: string[]
  groundedWithSearch?: boolean
}

export interface AnalyzeRequest {
  claim: string
}

export interface AnalyzeSuccessResponse {
  success: true
  data: AnalysisResult
}

export interface ErrorResponse {
  success: false
  error: string
}
