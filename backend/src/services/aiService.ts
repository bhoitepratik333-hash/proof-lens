import { GoogleGenAI, Type } from '@google/genai'
import { SYSTEM_PROMPT, buildUserPrompt } from '../prompts/analysisPrompt.js'
import type { AnalysisResult, EvidenceItem, SourceItem, VerdictLabel, Credibility } from '../types/analysis.js'

export class AIConfigError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AIConfigError'
  }
}

export class AIAnalysisError extends Error {
  public statusCode: number
  constructor(message: string, statusCode = 500) {
    super(message)
    this.name = 'AIAnalysisError'
    this.statusCode = statusCode
  }
}

/**
 * Extracts real web sources and search queries from Gemini grounding metadata.
 */
function extractGroundingMetadata(response: any): {
  sources: SourceItem[]
  searchesUsed: string[]
  groundedWithSearch: boolean
} {
  const candidate = response?.candidates?.[0]
  const grounding = candidate?.groundingMetadata

  const searchesUsed: string[] = Array.isArray(grounding?.webSearchQueries)
    ? grounding.webSearchQueries.filter((q: unknown): q is string => typeof q === 'string' && q.trim().length > 0)
    : []

  const sources: SourceItem[] = []
  const seenUrls = new Set<string>()

  if (Array.isArray(grounding?.groundingChunks)) {
    grounding.groundingChunks.forEach((chunk: any, index: number) => {
      const uri = chunk?.web?.uri
      if (typeof uri === 'string' && uri.startsWith('http') && !seenUrls.has(uri)) {
        seenUrls.add(uri)

        let publisher = 'Web Source'
        try {
          const parsed = new URL(uri)
          publisher = parsed.hostname.replace(/^www\./, '')
        } catch {}

        const title = typeof chunk?.web?.title === 'string' && chunk.web.title.trim().length > 0
          ? chunk.web.title.trim()
          : publisher

        sources.push({
          id: `src-${index}`,
          title,
          publisher,
          date: new Date().toISOString().split('T')[0],
          sourceType: 'Web Source',
          url: uri,
        })
      }
    })
  }

  return {
    sources,
    searchesUsed,
    groundedWithSearch: sources.length > 0 || searchesUsed.length > 0,
  }
}

/**
 * Validates and normalizes raw AI output into a strict AnalysisResult object.
 */
function validateAndNormalizeAIResponse(
  raw: unknown,
  userClaim: string,
  groundingData: { sources: SourceItem[]; searchesUsed: string[]; groundedWithSearch: boolean },
): AnalysisResult {
  if (!raw || typeof raw !== 'object') {
    throw new AIAnalysisError('Gemini model returned a non-object response', 502)
  }

  const obj = raw as Record<string, unknown>

  // Verdict validation
  const validVerdicts: VerdictLabel[] = [
    'Likely True',
    'Misleading',
    'Likely False',
    'Not Enough Evidence',
  ]

  let verdict: VerdictLabel = 'Not Enough Evidence'
  if (typeof obj.verdict === 'string' && validVerdicts.includes(obj.verdict as VerdictLabel)) {
    verdict = obj.verdict as VerdictLabel
  }

  // Confidence validation (0-100)
  let confidence = 50
  if (typeof obj.confidence === 'number' && !isNaN(obj.confidence)) {
    confidence = Math.max(0, Math.min(100, Math.round(obj.confidence)))
  }

  // Explanation validation
  const explanation =
    typeof obj.explanation === 'string' && obj.explanation.trim().length > 0
      ? obj.explanation.trim()
      : 'Analysis completed based on available web evidence.'

  // Key takeaway validation
  const keyTakeaway =
    typeof obj.keyTakeaway === 'string' && obj.keyTakeaway.trim().length > 0
      ? obj.keyTakeaway.trim()
      : 'The evidence requires careful evaluation.'

  // Evidence normalization helper
  const normalizeEvidence = (arr: unknown): EvidenceItem[] => {
    if (!Array.isArray(arr)) return []
    return arr
      .filter((item): item is Record<string, unknown> => item && typeof item === 'object')
      .map((item) => {
        const title = typeof item.title === 'string' ? item.title.trim() : 'Analysis Point'
        const summary = typeof item.summary === 'string' ? item.summary.trim() : ''
        const sourceName = typeof item.sourceName === 'string' ? item.sourceName.trim() : 'General Knowledge'
        const sourceType = typeof item.sourceType === 'string' ? item.sourceType.trim() : 'Web Source'
        
        let credibility: Credibility = 'Medium'
        if (typeof item.credibility === 'string') {
          const lower = item.credibility.toLowerCase()
          if (lower === 'high') credibility = 'High'
          else if (lower === 'low') credibility = 'Low'
          else credibility = 'Medium'
        }

        const sourceUrl = typeof item.sourceUrl === 'string' && item.sourceUrl.startsWith('http')
          ? item.sourceUrl.trim()
          : undefined

        return {
          title,
          summary,
          sourceName,
          sourceType,
          credibility,
          sourceUrl,
        }
      })
  }

  let supportingEvidence = normalizeEvidence(obj.supportingEvidence)
  let contradictingEvidence = normalizeEvidence(obj.contradictingEvidence)

  // Attach real grounded source URLs to evidence items if available
  if (groundingData.sources.length > 0) {
    const linkSourceUrl = (ev: EvidenceItem): EvidenceItem => {
      if (ev.sourceUrl) return ev
      const match = groundingData.sources.find(s =>
        ev.sourceName.toLowerCase().includes(s.publisher.toLowerCase()) ||
        s.publisher.toLowerCase().includes(ev.sourceName.toLowerCase()) ||
        ev.summary.toLowerCase().includes(s.publisher.toLowerCase())
      )
      return {
        ...ev,
        sourceUrl: match ? match.url : groundingData.sources[0].url,
      }
    }

    supportingEvidence = supportingEvidence.map(linkSourceUrl)
    contradictingEvidence = contradictingEvidence.map(linkSourceUrl)
  }

  return {
    claim: userClaim,
    verdict,
    confidence,
    explanation,
    supportingEvidence,
    contradictingEvidence,
    keyTakeaway,
    sources: groundingData.sources,
    searchesUsed: groundingData.searchesUsed,
    groundedWithSearch: groundingData.groundedWithSearch,
  }
}

/**
 * Sends a claim to Google Gemini with live Google Search Grounding enabled via official @google/genai SDK.
 */
export async function analyzeClaim(claim: string): Promise<AnalysisResult> {
  const apiKey = process.env.AI_API_KEY?.trim()
  const model = process.env.AI_MODEL?.trim() || 'gemini-3.6-flash'

  console.log(`[aiService] Preparing Gemini Search Grounding request | model: "${model}" | apiKey configured: ${Boolean(apiKey)}`)

  if (!apiKey) {
    throw new AIConfigError(
      'AI service configuration missing. Required environment variable: AI_API_KEY.',
    )
  }

  const startTime = Date.now()

  try {
    const ai = new GoogleGenAI({ apiKey })

    console.log(`[aiService] Dispatching generateContent with googleSearch tool to Gemini SDK...`)

    const apiPromise = ai.models.generateContent({
      model,
      contents: buildUserPrompt(claim),
      config: {
        systemInstruction: SYSTEM_PROMPT,
        tools: [{ googleSearch: {} }], // Enable live Google Search Grounding!
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            claim: { type: Type.STRING },
            verdict: {
              type: Type.STRING,
              enum: ['Likely True', 'Misleading', 'Likely False', 'Not Enough Evidence'],
            },
            confidence: { type: Type.INTEGER },
            explanation: { type: Type.STRING },
            supportingEvidence: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  sourceName: { type: Type.STRING },
                  sourceType: { type: Type.STRING },
                  credibility: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
                },
                required: ['title', 'summary', 'sourceName', 'sourceType', 'credibility'],
              },
            },
            contradictingEvidence: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  sourceName: { type: Type.STRING },
                  sourceType: { type: Type.STRING },
                  credibility: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
                },
                required: ['title', 'summary', 'sourceName', 'sourceType', 'credibility'],
              },
            },
            keyTakeaway: { type: Type.STRING },
          },
          required: [
            'claim',
            'verdict',
            'confidence',
            'explanation',
            'supportingEvidence',
            'contradictingEvidence',
            'keyTakeaway',
          ],
        },
        temperature: 0.2,
      },
    })

    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new AIAnalysisError('Gemini API request timed out after 30s.', 504)), 30000)
    })

    const response = await Promise.race([apiPromise, timeoutPromise])

    const duration = Date.now() - startTime
    console.log(`[aiService] Gemini Search Grounding response generated in ${duration}ms`)

    const groundingData = extractGroundingMetadata(response)
    console.log(`[aiService] Grounding metadata extracted: ${groundingData.sources.length} sources, ${groundingData.searchesUsed.length} queries`)

    const content = response.text
    if (!content) {
      throw new AIAnalysisError('Empty text response received from Gemini model', 502)
    }

    let sanitizedContent = content.trim()
    if (sanitizedContent.startsWith('```json')) {
      sanitizedContent = sanitizedContent.replace(/^```json\s*/, '').replace(/\s*```$/, '')
    } else if (sanitizedContent.startsWith('```')) {
      sanitizedContent = sanitizedContent.replace(/^```\s*/, '').replace(/\s*```$/, '')
    }

    let parsedJSON: unknown
    try {
      parsedJSON = JSON.parse(sanitizedContent)
    } catch {
      throw new AIAnalysisError('Failed to parse Gemini response as valid JSON', 502)
    }

    return validateAndNormalizeAIResponse(parsedJSON, claim, groundingData)
  } catch (error: unknown) {
    const duration = Date.now() - startTime
    console.error(`[aiService] Gemini Search Grounding request failed after ${duration}ms:`, error instanceof Error ? error.message : error)

    if (error instanceof AIConfigError || error instanceof AIAnalysisError) {
      throw error
    }

    const message = error instanceof Error ? error.message : 'Unknown Gemini SDK error'
    const safeMessage = message.replace(/(?:sk-|AQ\.)[a-zA-Z0-9\-_.]+/g, '[REDACTED_KEY]')

    if (safeMessage.includes('API_KEY_INVALID') || safeMessage.includes('401')) {
      throw new AIAnalysisError('Gemini API Authentication failed. Please verify your AI_API_KEY.', 500)
    } else if (safeMessage.includes('404') || safeMessage.includes('NOT_FOUND')) {
      throw new AIAnalysisError(`Gemini Model not found (404). Please verify AI_MODEL ("${model}").`, 502)
    } else if (safeMessage.includes('RESOURCE_EXHAUSTED') || safeMessage.includes('429')) {
      throw new AIAnalysisError('Gemini API rate limit exceeded. Please try again later.', 429)
    }

    throw new AIAnalysisError(`Gemini Analysis failed: ${safeMessage}`, 500)
  }
}
