/**
 * Enhanced Gemini AI Service for VibeForge
 * 
 * Provides AI co-pilot functionality with:
 * - Caching for performance
 * - Rate limiting
 * - Streaming responses
 * - Enhanced error handling
 * - Advanced prompt engineering
 */

import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai'
import { createHash } from 'crypto'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.VITE_GOOGLE_API_KEY

if (!GEMINI_API_KEY) {
  console.warn('⚠️ GEMINI_API_KEY not found. AI features will be disabled.')
}

const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null
const model = genAI?.getGenerativeModel({ 
  model: 'gemini-pro',
  generationConfig: {
    temperature: 0.7,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 2048,
  },
})

// In-memory cache (replace with Redis in production)
const cache = new Map<string, { data: any; expires: number }>()
const CACHE_TTL = 1000 * 60 * 15 // 15 minutes

// Rate limiting (simple in-memory, use Redis in production)
const rateLimit = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT = 30 // requests per window
const RATE_WINDOW = 1000 * 60 // 1 minute

export type Perspective = 'founder' | 'investor' | 'customer' | 'ai'

export interface StrategyAnalysis {
  strengths: string[]
  weaknesses: string[]
  opportunities: string[]
  risks: string[]
  recommendations: string[]
  perspective: Perspective
  score?: number
  confidence?: number
  industryBenchmarks?: {
    averageScore: number
    percentile: number
  }
}

export interface StrategyRecommendation {
  priority: number
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  effort: 'low' | 'medium' | 'high'
  timeline: string
  estimatedROI?: string
  dependencies?: string[]
}

export interface StreamingChunk {
  type: 'text' | 'analysis' | 'complete'
  content: string
  progress?: number
}

/**
 * Check rate limit for a user
 */
function checkRateLimit(userId: string): boolean {
  const now = Date.now()
  const userLimit = rateLimit.get(userId)

  if (!userLimit || now > userLimit.resetAt) {
    rateLimit.set(userId, { count: 1, resetAt: now + RATE_WINDOW })
    return true
  }

  if (userLimit.count >= RATE_LIMIT) {
    return false
  }

  userLimit.count++
  return true
}

/**
 * Generate cache key
 */
function getCacheKey(operation: string, ...args: any[]): string {
  const key = `${operation}:${JSON.stringify(args)}`
  return createHash('md5').update(key).digest('hex')
}

/**
 * Get from cache
 */
function getCached<T>(key: string): T | null {
  const cached = cache.get(key)
  if (!cached) return null
  
  if (Date.now() > cached.expires) {
    cache.delete(key)
    return null
  }
  
  return cached.data as T
}

/**
 * Set cache
 */
function setCache<T>(key: string, data: T, ttl: number = CACHE_TTL): void {
  cache.set(key, {
    data,
    expires: Date.now() + ttl,
  })
}

/**
 * Enhanced prompt with few-shot examples
 */
function buildEnhancedAnalysisPrompt(
  strategy: string,
  perspective: Perspective,
  context?: Record<string, any>
): string {
  const perspectivePrompts = {
    founder: {
      focus: 'execution feasibility, resource requirements, growth potential, team capabilities',
      examples: [
        'Example: A B2B SaaS strategy focusing on enterprise sales would need strong sales team, longer sales cycles, and higher CAC.',
        'Example: A consumer app strategy should prioritize user acquisition channels, retention mechanisms, and viral growth loops.',
      ],
    },
    investor: {
      focus: 'scalability, market opportunity, ROI potential, risk assessment, exit strategy',
      examples: [
        'Example: A strategy targeting a $10B TAM with 1% market share potential shows strong scalability.',
        'Example: High customer acquisition costs relative to LTV indicate potential unit economics issues.',
      ],
    },
    customer: {
      focus: 'value proposition clarity, pain points addressed, user experience, pricing perception',
      examples: [
        'Example: A strategy emphasizing "enterprise-grade security" addresses B2B customer concerns about data protection.',
        'Example: Transparent pricing and free trial periods reduce customer acquisition friction.',
      ],
    },
    ai: {
      focus: 'data-driven opportunities, optimization potential, emerging trends, competitive intelligence',
      examples: [
        'Example: AI analysis shows 23% of similar strategies succeed when focusing on content marketing in Q1.',
        'Example: Competitor analysis reveals untapped market segment with 40% lower CAC.',
      ],
    },
  }

  const config = perspectivePrompts[perspective]
  const industryContext = context?.industry 
    ? `\nIndustry Context: ${context.industry}`
    : ''
  const stageContext = context?.stage
    ? `\nStartup Stage: ${context.stage}`
    : ''

  return `You are VibeForge's advanced AI co-pilot, specialized in startup marketing strategy analysis.

ANALYSIS PERSPECTIVE: ${perspective.toUpperCase()}
Focus Areas: ${config.focus}

${config.examples.map(e => `- ${e}`).join('\n')}

STRATEGY TO ANALYZE:
${strategy}
${industryContext}${stageContext}

${context ? `ADDITIONAL CONTEXT:\n${JSON.stringify(context, null, 2)}` : ''}

ANALYSIS REQUIREMENTS:
1. Provide 3-5 specific strengths with concrete examples
2. Identify 2-4 critical weaknesses with actionable fixes
3. Highlight 3-5 opportunities ranked by potential impact
4. Assess 2-4 risks with mitigation strategies
5. Generate 5-7 prioritized recommendations with implementation steps
6. Assign a score (0-10) with confidence level
7. Compare against industry benchmarks if context provided

RESPONSE FORMAT (strict JSON):
{
  "strengths": ["specific strength with example"],
  "weaknesses": ["weakness with suggested fix"],
  "opportunities": ["opportunity with impact estimate"],
  "risks": ["risk with mitigation"],
  "recommendations": ["actionable recommendation"],
  "score": 7.5,
  "confidence": 0.85,
  "industryBenchmarks": {
    "averageScore": 6.2,
    "percentile": 75
  }
}

Be specific, actionable, and data-driven. Avoid generic advice.`
}

/**
 * Analyze strategy with caching and rate limiting
 */
export async function analyzeStrategy(
  strategy: string,
  perspective: Perspective = 'ai',
  context?: Record<string, any>,
  userId?: string
): Promise<StrategyAnalysis> {
  if (!model) {
    throw new Error('Gemini API key not configured')
  }

  // Rate limiting
  if (userId && !checkRateLimit(userId)) {
    throw new Error('Rate limit exceeded. Please wait before requesting another analysis.')
  }

  // Check cache
  const cacheKey = getCacheKey('analyze', strategy, perspective, context)
  const cached = getCached<StrategyAnalysis>(cacheKey)
  if (cached) {
    return cached
  }

  try {
    const prompt = buildEnhancedAnalysisPrompt(strategy, perspective, context)
    const result = await model.generateContent(prompt)
    const response = result.response.text()

    // Enhanced parsing with fallback
    const analysis = parseAnalysisResponse(response, perspective)
    
    // Cache result
    setCache(cacheKey, analysis)
    
    return analysis
  } catch (error: any) {
    console.error('Gemini API error:', error)
    
    // Enhanced error handling
    if (error.message?.includes('quota')) {
      throw new Error('API quota exceeded. Please try again later.')
    }
    if (error.message?.includes('safety')) {
      throw new Error('Content was blocked by safety filters. Please revise your strategy.')
    }
    
    throw new Error(`Analysis failed: ${error.message || 'Unknown error'}`)
  }
}

/**
 * Generate recommendations with enhanced prompts
 */
export async function generateRecommendations(
  strategy: string,
  focusArea?: string,
  userReputation: number = 0,
  userId?: string
): Promise<StrategyRecommendation[]> {
  if (!model) {
    throw new Error('Gemini API key not configured')
  }

  if (userId && !checkRateLimit(userId)) {
    throw new Error('Rate limit exceeded')
  }

  const cacheKey = getCacheKey('recommend', strategy, focusArea, userReputation)
  const cached = getCached<StrategyRecommendation[]>(cacheKey)
  if (cached) return cached

  const qualityLevel = userReputation > 1000 ? 'premium' : userReputation > 500 ? 'enhanced' : 'standard'
  
  const prompt = `Generate prioritized, actionable recommendations for improving this startup marketing strategy.

STRATEGY:
${strategy}

${focusArea ? `FOCUS AREA: ${focusArea}` : 'GENERAL IMPROVEMENTS'}

QUALITY LEVEL: ${qualityLevel}
${qualityLevel === 'premium' ? 'Provide advanced, data-driven recommendations with ROI estimates and industry benchmarks.' : ''}
${qualityLevel === 'enhanced' ? 'Include impact analysis and implementation guidance.' : 'Provide practical, actionable recommendations.'}

RECOMMENDATION REQUIREMENTS:
1. Prioritize by impact vs effort (use impact-effort matrix)
2. Include specific implementation steps
3. Estimate timeline and resources needed
4. ${qualityLevel === 'premium' ? 'Provide ROI estimates and dependencies' : 'Focus on quick wins first'}

RESPONSE FORMAT (JSON array):
[
  {
    "priority": 1,
    "title": "Clear, actionable title",
    "description": "Detailed description with steps",
    "impact": "high|medium|low",
    "effort": "low|medium|high",
    "timeline": "1-2 weeks",
    ${qualityLevel === 'premium' ? '"estimatedROI": "2.5x", "dependencies": ["prerequisite"]' : ''}
  }
]

Return top 5-7 recommendations, prioritized by impact.`

  try {
    const result = await model.generateContent(prompt)
    const response = result.response.text()
    const recommendations = parseRecommendationsResponse(response)
    
    setCache(cacheKey, recommendations)
    return recommendations
  } catch (error: any) {
    console.error('Recommendations error:', error)
    throw new Error(`Failed to generate recommendations: ${error.message}`)
  }
}

/**
 * Get real-time suggestions with debouncing
 */
export async function getRealtimeSuggestions(
  currentContent: string,
  recentChanges?: string,
  cursorPosition?: number,
  userId?: string
): Promise<string[]> {
  if (!model) {
    return []
  }

  // Skip if content too short
  if (currentContent.length < 20) {
    return []
  }

  // Light rate limiting for suggestions
  if (userId) {
    const limitKey = `${userId}:suggestions`
    const limit = rateLimit.get(limitKey)
    if (limit && limit.count > 10 && Date.now() < limit.resetAt) {
      return []
    }
    if (!limit) {
      rateLimit.set(limitKey, { count: 1, resetAt: Date.now() + 10000 })
    } else {
      limit.count++
    }
  }

  const prompt = `Provide 3-5 concise, real-time suggestions for improving this strategy as it's being written.

CURRENT CONTENT:
${currentContent.slice(0, 1000)}${currentContent.length > 1000 ? '...' : ''}

${recentChanges ? `RECENT CHANGES:\n${recentChanges.slice(0, 200)}` : ''}
${cursorPosition ? `CURSOR POSITION: ${cursorPosition}` : ''}

REQUIREMENTS:
- Keep suggestions under 50 words each
- Focus on immediate improvements
- Be specific and actionable
- Consider context around cursor position

Return as JSON array: ["suggestion 1", "suggestion 2", ...]`

  try {
    const result = await model.generateContent(prompt)
    const response = result.response.text()
    
    // Parse JSON array or fallback to line parsing
    try {
      const parsed = JSON.parse(response)
      return Array.isArray(parsed) ? parsed.slice(0, 5) : []
    } catch {
      return response
        .split('\n')
        .filter((line) => line.trim().startsWith('-') || line.trim().match(/^\d+\./))
        .map((line) => line.replace(/^[-•\d.\s"\[\]]+/g, '').trim())
        .filter((line) => line.length > 0 && line.length < 100)
        .slice(0, 5)
    }
  } catch {
    return []
  }
}

/**
 * Extract insights with structured output
 */
export async function extractInsights(strategy: string): Promise<Record<string, any>> {
  if (!model) {
    return {}
  }

  const cacheKey = getCacheKey('insights', strategy)
  const cached = getCached<Record<string, any>>(cacheKey)
  if (cached) return cached

  const prompt = `Extract structured insights from this startup marketing strategy.

STRATEGY:
${strategy}

Extract and return as JSON:
{
  "metrics": ["specific KPIs mentioned"],
  "targetAudience": "primary target audience description",
  "channels": ["marketing channels identified"],
  "budget": "budget range or estimate",
  "timeline": "timeline or milestones",
  "risks": ["identified risks"],
  "assumptions": ["key assumptions"],
  "successCriteria": ["how success is measured"]
}`

  try {
    const result = await model.generateContent(prompt)
    const response = result.response.text()
    
    try {
      const insights = JSON.parse(response)
      setCache(cacheKey, insights)
      return insights
    } catch {
      return { insights: response }
    }
  } catch {
    return {}
  }
}

/**
 * Stream analysis (for real-time UI updates)
 */
export async function* streamAnalysis(
  strategy: string,
  perspective: Perspective = 'ai'
): AsyncGenerator<StreamingChunk> {
  if (!model) {
    yield { type: 'complete', content: 'AI service unavailable' }
    return
  }

  try {
    const prompt = buildEnhancedAnalysisPrompt(strategy, perspective)
    
    // Note: Gemini doesn't support streaming in the same way, so we simulate it
    yield { type: 'text', content: 'Analyzing strategy...', progress: 10 }
    
    const result = await model.generateContent(prompt)
    const response = result.response.text()
    
    yield { type: 'text', content: 'Processing insights...', progress: 50 }
    
    const analysis = parseAnalysisResponse(response, perspective)
    
    yield { 
      type: 'analysis', 
      content: JSON.stringify(analysis),
      progress: 90
    }
    
    yield { type: 'complete', content: 'Analysis complete', progress: 100 }
  } catch (error: any) {
    yield { 
      type: 'complete', 
      content: `Error: ${error.message}`,
      progress: 100
    }
  }
}

// Enhanced response parsers
function parseAnalysisResponse(response: string, perspective: Perspective): StrategyAnalysis {
  // Try to extract JSON from markdown code blocks
  const jsonMatch = response.match(/```json\n([\s\S]*?)\n```/) || response.match(/```\n([\s\S]*?)\n```/)
  const jsonStr = jsonMatch ? jsonMatch[1] : response

  try {
    const parsed = JSON.parse(jsonStr)
    return {
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
      weaknesses: Array.isArray(parsed.weaknesses) ? parsed.weaknesses : [],
      opportunities: Array.isArray(parsed.opportunities) ? parsed.opportunities : [],
      risks: Array.isArray(parsed.risks) ? parsed.risks : [],
      recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : [],
      perspective,
      score: typeof parsed.score === 'number' ? parsed.score : undefined,
      confidence: typeof parsed.confidence === 'number' ? parsed.confidence : undefined,
      industryBenchmarks: parsed.industryBenchmarks || undefined,
    }
  } catch {
    // Fallback: try to extract structured data from text
    const strengths = extractSection(response, /strengths?/i)
    const weaknesses = extractSection(response, /weaknesses?/i)
    const opportunities = extractSection(response, /opportunities?/i)
    const risks = extractSection(response, /risks?/i)
    const recommendations = extractSection(response, /recommendations?/i)
    const scoreMatch = response.match(/score[:\s]+(\d+\.?\d*)/i)
    
    return {
      strengths: strengths.length > 0 ? strengths : [response],
      weaknesses,
      opportunities,
      risks,
      recommendations,
      perspective,
      score: scoreMatch ? parseFloat(scoreMatch[1]) : undefined,
    }
  }
}

function extractSection(text: string, pattern: RegExp): string[] {
  const lines = text.split('\n')
  const section: string[] = []
  let inSection = false

  for (const line of lines) {
    if (pattern.test(line)) {
      inSection = true
      continue
    }
    if (inSection) {
      if (line.trim().match(/^\d+[\.\)]|^[-•]/)) {
        section.push(line.replace(/^\d+[\.\)]\s*|^[-•]\s*/, '').trim())
      } else if (line.trim() && !line.match(/^[A-Z]/)) {
        section.push(line.trim())
      } else if (line.trim().match(/^[A-Z]/) && section.length > 0) {
        break
      }
    }
  }

  return section.filter(s => s.length > 0)
}

function parseRecommendationsResponse(response: string): StrategyRecommendation[] {
  const jsonMatch = response.match(/```json\n([\s\S]*?)\n```/) || response.match(/\[[\s\S]*\]/)
  const jsonStr = jsonMatch ? jsonMatch[0].replace(/```json\n?|```/g, '') : response

  try {
    const parsed = JSON.parse(jsonStr)
    return Array.isArray(parsed) 
      ? parsed.map((r, i) => ({
          priority: r.priority || i + 1,
          title: r.title || '',
          description: r.description || '',
          impact: r.impact || 'medium',
          effort: r.effort || 'medium',
          timeline: r.timeline || 'TBD',
          estimatedROI: r.estimatedROI,
          dependencies: r.dependencies,
        }))
      : []
  } catch {
    return []
  }
}

// Export cache utilities for testing
export const cacheUtils = {
  clear: () => cache.clear(),
  size: () => cache.size,
  getCache,
  setCache,
}
