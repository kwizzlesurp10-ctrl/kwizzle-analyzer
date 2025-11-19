import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, 
  Loader2, 
  Lightbulb, 
  TrendingUp, 
  AlertCircle, 
  Minimize2,
  Zap,
  BarChart3
} from 'lucide-react'
import { useGemini } from '@/hooks/useGemini'

export type Perspective = 'founder' | 'investor' | 'customer' | 'ai'

interface AICoPilotProps {
  strategyContent: string
  perspective?: Perspective
  onSuggestionClick?: (suggestion: string) => void
  autoSuggest?: boolean
  debounceMs?: number
}

export default function AICoPilot({
  strategyContent,
  perspective = 'ai',
  onSuggestionClick,
  autoSuggest = false,
  debounceMs = 1500,
}: AICoPilotProps) {
  const { 
    getSuggestions, 
    isSuggesting, 
    analyzeStrategy,
    analyzeAllPerspectives,
    generateRecommendations,
    isAnalyzing,
    isAnalyzingAll,
  } = useGemini()
  
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [isExpanded, setIsExpanded] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [analysis, setAnalysis] = useState<any>(null)
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<'suggestions' | 'analysis' | 'recommendations'>('suggestions')
  const [error, setError] = useState<string | null>(null)
  const debounceTimer = useRef<NodeJS.Timeout | undefined>(undefined)

  // Debounced auto-suggestions
  useEffect(() => {
    if (autoSuggest && strategyContent.length > 50) {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current)
      }

      debounceTimer.current = setTimeout(async () => {
        try {
          setError(null)
          const result = await getSuggestions(strategyContent)
          const newSuggestions = Array.isArray(result) ? result : []
          setSuggestions(newSuggestions)
          if (newSuggestions.length > 0 && !isExpanded) {
            setActiveTab('suggestions')
          }
        } catch (err: any) {
          setError(err.message || 'Failed to get suggestions')
        }
      }, debounceMs)

      return () => {
        if (debounceTimer.current) {
          clearTimeout(debounceTimer.current)
        }
      }
    }
  }, [strategyContent, autoSuggest, debounceMs, getSuggestions, isExpanded])

  const handleAnalyze = useCallback(async () => {
    try {
      setError(null)
      setActiveTab('analysis')
      setIsExpanded(true)
      const result = await analyzeStrategy(strategyContent, perspective)
      setAnalysis(result)
    } catch (err: any) {
      setError(err.message || 'Analysis failed')
    }
  }, [strategyContent, perspective, analyzeStrategy])

  const handleAnalyzeAll = useCallback(async () => {
    try {
      setError(null)
      setActiveTab('analysis')
      setIsExpanded(true)
      const result = await analyzeAllPerspectives(strategyContent)
      setAnalysis(result)
    } catch (err: any) {
      setError(err.message || 'Multi-perspective analysis failed')
    }
  }, [strategyContent, analyzeAllPerspectives])

  const handleGetRecommendations = useCallback(async () => {
    try {
      setError(null)
      setActiveTab('recommendations')
      setIsExpanded(true)
      const recs = await generateRecommendations(strategyContent)
      setRecommendations(recs)
    } catch (err: any) {
      setError(err.message || 'Failed to get recommendations')
    }
  }, [strategyContent, generateRecommendations])

  if (isMinimized) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="fixed bottom-4 right-4 z-50"
      >
        <button
          onClick={() => setIsMinimized(false)}
          className="p-3 bg-purple-600 hover:bg-purple-500 rounded-full shadow-lg transition-all"
        >
          <Sparkles className="w-5 h-5 text-white" />
        </button>
      </motion.div>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md w-full md:w-96">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-black/95 backdrop-blur-xl border border-purple-500/30 rounded-lg shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-purple-500/20">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Sparkles className="w-5 h-5 text-purple-400" />
              {(isSuggesting || isAnalyzing || isAnalyzingAll) && (
                <Loader2 className="w-3 h-3 text-purple-400 animate-spin absolute -top-1 -right-1" />
              )}
            </div>
            <span className="font-semibold text-white">AI Co-Pilot</span>
            {analysis?.score && (
              <span className="text-xs px-2 py-0.5 bg-purple-500/20 rounded text-purple-300">
                Score: {analysis.score.toFixed(1)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMinimized(true)}
              className="p-1 hover:bg-white/10 rounded transition-colors"
              title="Minimize"
            >
              <Minimize2 className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Error Display */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-4 py-2 bg-red-500/10 border-b border-red-500/20"
            >
              <div className="flex items-center gap-2 text-sm text-red-400">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Actions */}
        <div className="p-3 border-b border-purple-500/20 flex gap-2">
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="flex-1 px-3 py-1.5 text-xs bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed rounded transition-colors flex items-center justify-center gap-1"
          >
            <Zap className="w-3 h-3" />
            Analyze
          </button>
          <button
            onClick={handleAnalyzeAll}
            disabled={isAnalyzingAll}
            className="flex-1 px-3 py-1.5 text-xs bg-pink-600 hover:bg-pink-500 disabled:opacity-50 disabled:cursor-not-allowed rounded transition-colors flex items-center justify-center gap-1"
          >
            <BarChart3 className="w-3 h-3" />
            All Views
          </button>
          <button
            onClick={handleGetRecommendations}
            disabled={isAnalyzing}
            className="flex-1 px-3 py-1.5 text-xs bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed rounded transition-colors flex items-center justify-center gap-1"
          >
            <Lightbulb className="w-3 h-3" />
            Tips
          </button>
        </div>

        {/* Tabs */}
        {(suggestions.length > 0 || analysis || recommendations.length > 0) && (
          <div className="flex border-b border-purple-500/20">
            {suggestions.length > 0 && (
              <button
                onClick={() => setActiveTab('suggestions')}
                className={`flex-1 px-4 py-2 text-xs font-medium transition-colors ${
                  activeTab === 'suggestions'
                    ? 'text-purple-400 border-b-2 border-purple-400'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                Suggestions ({suggestions.length})
              </button>
            )}
            {analysis && (
              <button
                onClick={() => setActiveTab('analysis')}
                className={`flex-1 px-4 py-2 text-xs font-medium transition-colors ${
                  activeTab === 'analysis'
                    ? 'text-purple-400 border-b-2 border-purple-400'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                Analysis
              </button>
            )}
            {recommendations.length > 0 && (
              <button
                onClick={() => setActiveTab('recommendations')}
                className={`flex-1 px-4 py-2 text-xs font-medium transition-colors ${
                  activeTab === 'recommendations'
                    ? 'text-purple-400 border-b-2 border-purple-400'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                Tips ({recommendations.length})
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'suggestions' && suggestions.length > 0 && (
            <motion.div
              key="suggestions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 max-h-64 overflow-y-auto"
            >
              <div className="space-y-2">
                {suggestions.map((suggestion, i) => (
                  <motion.div
                    key={i}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-3 bg-purple-500/10 rounded-lg text-sm text-gray-300 hover:bg-purple-500/20 cursor-pointer transition-all border border-purple-500/20"
                    onClick={() => onSuggestionClick?.(suggestion)}
                  >
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>{suggestion}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'analysis' && analysis && (
            <motion.div
              key="analysis"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 max-h-96 overflow-y-auto"
            >
              <div className="space-y-4">
                {/* Score Display */}
                {analysis.score !== undefined && (
                  <div className="p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg border border-purple-500/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-purple-300">Strategy Score</span>
                      <span className="text-2xl font-bold gradient-text">{analysis.score.toFixed(1)}/10</span>
                    </div>
                    {analysis.confidence && (
                      <div className="text-xs text-gray-400">
                        Confidence: {(analysis.confidence * 100).toFixed(0)}%
                      </div>
                    )}
                  </div>
                )}

                {/* Strengths */}
                {analysis.strengths && analysis.strengths.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-green-400 mb-2">
                      <TrendingUp className="w-4 h-4" />
                      Strengths
                    </div>
                    <ul className="text-xs text-gray-300 space-y-1.5">
                      {analysis.strengths.map((s: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-green-400 mt-1">•</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Recommendations */}
                {analysis.recommendations && analysis.recommendations.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-purple-400 mb-2">
                      <Lightbulb className="w-4 h-4" />
                      Recommendations
                    </div>
                    <ul className="text-xs text-gray-300 space-y-1.5">
                      {analysis.recommendations.map((r: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-purple-400 mt-1">•</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Risks */}
                {analysis.risks && analysis.risks.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-red-400 mb-2">
                      <AlertCircle className="w-4 h-4" />
                      Risks
                    </div>
                    <ul className="text-xs text-gray-300 space-y-1.5">
                      {analysis.risks.map((r: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-red-400 mt-1">•</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'recommendations' && recommendations.length > 0 && (
            <motion.div
              key="recommendations"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 max-h-96 overflow-y-auto"
            >
              <div className="space-y-3">
                {recommendations.map((rec, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="text-xs font-semibold text-blue-400">
                        #{rec.priority} {rec.title}
                      </span>
                      <div className="flex gap-1">
                        <span className={`text-xs px-1.5 py-0.5 rounded ${
                          rec.impact === 'high' ? 'bg-green-500/20 text-green-400' :
                          rec.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {rec.impact}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-300 mb-2">{rec.description}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span>Effort: {rec.effort}</span>
                      <span>•</span>
                      <span>{rec.timeline}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {suggestions.length === 0 && !analysis && recommendations.length === 0 && !isSuggesting && (
          <div className="p-8 text-center">
            <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-2 opacity-50" />
            <p className="text-sm text-gray-400">
              Start writing to get AI suggestions
            </p>
          </div>
        )}
      </motion.div>
    </div>
  )
}
