/* ── Analysis domain types ── */

export type VerdictLabel =
  | 'Likely True'
  | 'Misleading'
  | 'Likely False'
  | 'Not Enough Evidence'
  | 'True'
  | 'Mostly True'
  | 'Mostly False'
  | 'False'
  | 'Unverifiable'

export type EvidenceStance = 'supporting' | 'contradicting'

export type SourceType =
  | 'Research Paper'
  | 'News Article'
  | 'Industry Report'
  | 'Government Data'
  | 'Expert Opinion'
  | 'Web Source'
  | 'AI Analysis'

export type Credibility = 'high' | 'medium' | 'low' | 'High' | 'Medium' | 'Low'

export interface EvidenceItem {
  id: string
  title: string
  summary: string
  sourceName: string
  sourceType: string
  credibility: Credibility
  stance: EvidenceStance
  sourceUrl?: string
}

export interface SourceItem {
  id: string
  title: string
  publisher: string
  date: string
  sourceType: string
  url?: string
}

export interface AnalysisResult {
  claim: string
  verdict: VerdictLabel
  confidence: number // 0–100
  explanation: string
  keyTakeaway: string
  evidence: EvidenceItem[]
  sources: SourceItem[]
  searchesUsed?: string[]
  groundedWithSearch?: boolean
  analyzedAt: string // ISO date string
}
