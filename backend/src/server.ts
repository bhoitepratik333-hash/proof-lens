import dotenv from 'dotenv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cors from 'cors'
import type { Request, Response, NextFunction } from 'express'
import analysisRouter from './routes/analysis.js'

// ── Environment Configuration ──
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Explicitly load .env relative to backend/ directory, then fallback to CWD
dotenv.config({ path: path.resolve(__dirname, '../.env') })
dotenv.config()

const app = express()
const PORT = parseInt(process.env.PORT || '3001', 10)

// ── Middleware ──

app.use(cors({
  origin: [
    'http://localhost:5173',   // Vite dev server default
    'http://localhost:5174',   // Vite dev server fallback
    'http://localhost:4173',   // Vite preview
  ],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}))

app.use(express.json({ limit: '16kb' }))

// ── Routes ──

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' })
})

app.use('/api', analysisRouter)

// ── 404 handler ──

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
  })
})

// ── Centralized error handler ──

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[server] Unhandled error:', err.message)
  res.status(500).json({
    success: false,
    error: 'Internal server error',
  })
})

// ── Start ──

app.listen(PORT, () => {
  console.log(`[server] Proof Lens backend running on http://localhost:${PORT}`)
  console.log(`[server] Health check: http://localhost:${PORT}/health`)
  console.log(`[server] Analysis API: POST http://localhost:${PORT}/api/analyze`)
})
