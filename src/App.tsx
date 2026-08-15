import { useState, useCallback } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ClaimInput from './components/ClaimInput'
import ExampleClaims from './components/ExampleClaims'
import AnalysisLoading from './components/AnalysisLoading'
import AnalysisPage from './components/AnalysisPage'
import AnalysisError from './components/AnalysisError'
import { analyzeClaimApi } from './services/analysisApi'
import type { AnalysisResult } from './types/analysis'

type AppView = 'input' | 'loading' | 'result' | 'error'

function App() {
  const [view, setView] = useState<AppView>('input')
  const [claim, setClaim] = useState('')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleAnalyze = useCallback(async () => {
    const trimmed = claim.trim()
    if (trimmed.length === 0) return
    setView('loading')
    setErrorMessage(null)

    try {
      const data = await analyzeClaimApi(trimmed)
      setResult(data)
      setView('result')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err: unknown) {
      console.error('[App] Analysis request failed:', err)
      const message = err instanceof Error ? err.message : 'We couldn\'t analyze this claim right now. Please try again.'
      setErrorMessage(message)
      setView('error')
    }
  }, [claim])

  const handleNewAnalysis = useCallback(() => {
    setView('input')
    setClaim('')
    setResult(null)
    setErrorMessage(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="min-h-screen bg-surface-950">
      <Header />

      <main>
        {view === 'input' && (
          <>
            <Hero />
            <ClaimInput value={claim} onChange={setClaim} onAnalyze={handleAnalyze} />
            <ExampleClaims onSelect={setClaim} />
          </>
        )}

        {view === 'loading' && <AnalysisLoading />}

        {view === 'result' && result && (
          <AnalysisPage result={result} onNewAnalysis={handleNewAnalysis} />
        )}

        {view === 'error' && (
          <AnalysisError
            message={errorMessage || ''}
            onRetry={handleAnalyze}
            onNewAnalysis={handleNewAnalysis}
          />
        )}
      </main>
    </div>
  )
}

export default App
