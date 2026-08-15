import type { AnalysisResult, EvidenceItem, SourceItem, VerdictLabel } from '../types/analysis'

const API_BASE_URL = 'http://localhost:3001'
const REQUEST_TIMEOUT_MS = 30000 // 30 second client timeout

export interface BackendEvidenceItem {
  title: string
  summary: string
  sourceName: string
  sourceType: string
  credibility: string
  sourceUrl?: string
}

export interface BackendSourceItem {
  id: string
  title: string
  publisher: string
  date: string
  sourceType: string
  url: string
}

export interface BackendAnalysisData {
  claim: string
  verdict: VerdictLabel
  confidence: number
  explanation: string
  supportingEvidence: BackendEvidenceItem[]
  contradictingEvidence: BackendEvidenceItem[]
  keyTakeaway: string
  sources?: BackendSourceItem[]
  searchesUsed?: string[]
  groundedWithSearch?: boolean
}

export interface BackendApiResponse {
  success: boolean
  data?: BackendAnalysisData
  error?: string
}

/**
 * Calls the backend POST /api/analyze endpoint with the given claim
 * and maps the response into an AnalysisResult structure for the UI.
 */
export async function analyzeClaimApi(claim: string): Promise<AnalysisResult> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}/api/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ claim }),
      signal: controller.signal,
    })
  } catch (error: unknown) {
    clearTimeout(timeoutId)
    if (error && typeof error === 'object' && 'name' in error && error.name === 'AbortError') {
      console.error('[analysisApi] Request timed out after 30s')
      throw new Error('Analysis request timed out. Please check your network connection and try again.')
    }
    console.error('[analysisApi] Network error:', error)
    throw new Error('We couldn\'t connect to the verification server. Please ensure the backend is running on http://localhost:3001.')
  } finally {
    clearTimeout(timeoutId)
  }

  let body: BackendApiResponse
  try {
    body = await response.json()
  } catch (parseErr) {
    console.error('[analysisApi] JSON parse error:', parseErr)
    throw new Error('Received an invalid response from the verification server.')
  }

  if (!response.ok || !body.success || !body.data) {
    const errorMsg = body.error || 'We couldn\'t analyze this claim right now. Please try again.'
    throw new Error(errorMsg)
  }

  const data = body.data

  const supporting: EvidenceItem[] = (data.supportingEvidence || []).map((item, i) => ({
    id: `ev-s-${i}`,
    title: item.title,
    summary: item.summary,
    sourceName: item.sourceName,
    sourceType: item.sourceType as EvidenceItem['sourceType'],
    credibility: (item.credibility as EvidenceItem['credibility']) || 'Medium',
    stance: 'supporting',
    sourceUrl: item.sourceUrl,
  }))

  const contradicting: EvidenceItem[] = (data.contradictingEvidence || []).map((item, i) => ({
    id: `ev-c-${i}`,
    title: item.title,
    summary: item.summary,
    sourceName: item.sourceName,
    sourceType: item.sourceType as EvidenceItem['sourceType'],
    credibility: (item.credibility as EvidenceItem['credibility']) || 'Medium',
    stance: 'contradicting',
    sourceUrl: item.sourceUrl,
  }))

  const evidence: EvidenceItem[] = [...supporting, ...contradicting]
  
  const sources: SourceItem[] = (data.sources || []).map((s, i) => ({
    id: s.id || `src-${i}`,
    title: s.title,
    publisher: s.publisher,
    date: s.date,
    sourceType: s.sourceType,
    url: s.url,
  }))

  return {
    claim: data.claim || claim,
    verdict: data.verdict || 'Not Enough Evidence',
    confidence: typeof data.confidence === 'number' ? data.confidence : 50,
    explanation: data.explanation || '',
    keyTakeaway: data.keyTakeaway || '',
    evidence,
    sources,
    searchesUsed: data.searchesUsed || [],
    groundedWithSearch: Boolean(data.groundedWithSearch || sources.length > 0),
    analyzedAt: new Date().toISOString(),
  }
}
