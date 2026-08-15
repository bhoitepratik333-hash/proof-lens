import type { AnalysisResult } from '../types/analysis'

/**
 * Mock analysis result for the "AI will replace most software developers" claim.
 *
 * This file is the ONLY place mock data lives.
 * When the real API is connected, replace `getMockAnalysis()` with the API call.
 */

const MOCK_RESULT: AnalysisResult = {
  claim: 'AI will replace most software developers.',
  verdict: 'Misleading',
  confidence: 82,
  explanation:
    'AI is increasingly automating parts of software development, but current evidence does not support the stronger claim that most software developers will be replaced entirely. The impact is more likely to involve changing workflows and roles.',
  keyTakeaway:
    'While AI tools like code assistants are boosting developer productivity and automating routine tasks, expert consensus and labor-market data suggest the profession will evolve rather than disappear. Demand for developers continues to grow, though the skills required are shifting toward AI-augmented workflows.',
  evidence: [
    {
      id: 'ev-s1',
      title: 'AI coding assistants boost productivity by 30–55%',
      summary:
        'Studies from GitHub and McKinsey show that developers using AI-powered coding assistants complete tasks significantly faster, suggesting AI is already transforming development workflows.',
      sourceName: 'McKinsey Global Institute',
      sourceType: 'Industry Report',
      credibility: 'high',
      stance: 'supporting',
    },
    {
      id: 'ev-s2',
      title: 'Automated code generation handles routine tasks',
      summary:
        'Recent advances in large language models demonstrate the ability to generate boilerplate code, write tests, and fix simple bugs with minimal human guidance.',
      sourceName: 'IEEE Spectrum',
      sourceType: 'Research Paper',
      credibility: 'high',
      stance: 'supporting',
    },
    {
      id: 'ev-c1',
      title: 'Developer employment continues to grow globally',
      summary:
        'Bureau of Labor Statistics data projects 25% growth in software developer employment through 2032, significantly outpacing average occupations despite AI adoption.',
      sourceName: 'U.S. Bureau of Labor Statistics',
      sourceType: 'Government Data',
      credibility: 'high',
      stance: 'contradicting',
    },
    {
      id: 'ev-c2',
      title: 'AI tools augment rather than replace engineering judgment',
      summary:
        'Industry experts emphasize that AI excels at code generation but struggles with system design, ambiguous requirements, and complex debugging — core skills that define senior engineering roles.',
      sourceName: 'Communications of the ACM',
      sourceType: 'Expert Opinion',
      credibility: 'medium',
      stance: 'contradicting',
    },
  ],
  sources: [
    {
      id: 'src-1',
      title: 'The Economic Potential of Generative AI',
      publisher: 'McKinsey Global Institute',
      date: '2024-06-14',
      sourceType: 'Industry Report',
    },
    {
      id: 'src-2',
      title: 'Occupational Outlook: Software Developers',
      publisher: 'U.S. Bureau of Labor Statistics',
      date: '2024-09-04',
      sourceType: 'Government Data',
    },
    {
      id: 'src-3',
      title: 'The Scope and Limits of AI Code Generation',
      publisher: 'Communications of the ACM',
      date: '2024-03-21',
      sourceType: 'Research Paper',
    },
  ],
  analyzedAt: new Date().toISOString(),
}

/**
 * Simulate an analysis API call.
 * Replaces the claim text in the mock result with the user's actual input.
 */
export function getMockAnalysis(claim: string): AnalysisResult {
  return {
    ...MOCK_RESULT,
    claim,
    analyzedAt: new Date().toISOString(),
  }
}
