import { Router } from 'express'
import type { Request, Response } from 'express'
import { analyzeClaim, AIConfigError, AIAnalysisError } from '../services/aiService.js'
import type { AnalyzeRequest, AnalyzeSuccessResponse, ErrorResponse } from '../types/analysis.js'

const router = Router()

const MAX_CLAIM_LENGTH = 1000

/**
 * POST /api/analyze
 *
 * Validates the submitted claim and passes it to the AI service.
 */
router.post(
  '/analyze',
  async (
    req: Request<object, AnalyzeSuccessResponse | ErrorResponse, AnalyzeRequest>,
    res: Response<AnalyzeSuccessResponse | ErrorResponse>,
  ) => {
    const startTime = Date.now()

    try {
      const { claim } = req.body

      // ── Input Validation ──

      if (claim === undefined || claim === null) {
        console.warn('[server] POST /api/analyze rejected: Missing claim field')
        res.status(400).json({
          success: false,
          error: 'Missing required field: claim',
        })
        return
      }

      if (typeof claim !== 'string') {
        console.warn('[server] POST /api/analyze rejected: Claim is not a string')
        res.status(400).json({
          success: false,
          error: 'Field "claim" must be a string',
        })
        return
      }

      const trimmed = claim.trim()

      if (trimmed.length === 0) {
        console.warn('[server] POST /api/analyze rejected: Empty claim')
        res.status(400).json({
          success: false,
          error: 'Claim must not be empty',
        })
        return
      }

      if (trimmed.length > MAX_CLAIM_LENGTH) {
        console.warn(`[server] POST /api/analyze rejected: Claim exceeds length limit (${trimmed.length} > ${MAX_CLAIM_LENGTH})`)
        res.status(400).json({
          success: false,
          error: `Claim must not exceed ${MAX_CLAIM_LENGTH} characters (received ${trimmed.length})`,
        })
        return
      }

      console.log(`[server] Processing POST /api/analyze - claim length: ${trimmed.length}`)

      // ── Delegate to AI Service ──
      const result = await analyzeClaim(trimmed)

      const duration = Date.now() - startTime
      console.log(`[server] POST /api/analyze succeeded in ${duration}ms`)

      res.json({
        success: true,
        data: result,
      })
    } catch (error: unknown) {
      const duration = Date.now() - startTime

      if (error instanceof AIConfigError) {
        console.error(`[server] POST /api/analyze failed (${duration}ms) - Config Error:`, error.message)
        res.status(500).json({
          success: false,
          error: error.message,
        })
        return
      }

      if (error instanceof AIAnalysisError) {
        console.error(`[server] POST /api/analyze failed (${duration}ms) - Status ${error.statusCode}:`, error.message)
        res.status(error.statusCode).json({
          success: false,
          error: error.message,
        })
        return
      }

      console.error(`[server] POST /api/analyze failed (${duration}ms) - Unexpected Error:`, error)
      res.status(500).json({
        success: false,
        error: 'Failed to analyze claim. Please try again later.',
      })
    }
  },
)

export default router
