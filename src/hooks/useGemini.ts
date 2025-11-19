import { trpc } from '@/lib/trpc'

export type Perspective = 'founder' | 'investor' | 'customer' | 'ai'

/**
 * React hook for Gemini AI co-pilot functionality
 * 
 * Provides easy access to:
 * - Strategy analysis from multiple perspectives
 * - Real-time suggestions during editing
 * - Recommendations generation
 * - Insights extraction
 */
export function useGemini() {
  const analyzeMutation = trpc.gemini.analyze.useMutation()
  const recommendMutation = trpc.gemini.recommend.useMutation()
  const suggestMutation = trpc.gemini.suggest.useMutation()
  const extractMutation = trpc.gemini.extractInsights.useMutation()
  const analyzeAllMutation = trpc.gemini.analyzeAll.useMutation()

  return {
    // Analyze strategy from specific perspective
    analyzeStrategy: async (strategy: string, perspective: Perspective = 'ai', context?: Record<string, any>) => {
      return analyzeMutation.mutateAsync({
        strategy,
        perspective,
        context,
      })
    },

    // Generate recommendations
    generateRecommendations: async (strategy: string, focusArea?: string, userReputation?: number) => {
      return recommendMutation.mutateAsync({
        strategy,
        focusArea,
        userReputation,
      })
    },

    // Get real-time suggestions
    getSuggestions: async (currentContent: string, recentChanges?: string, cursorPosition?: number) => {
      return suggestMutation.mutateAsync({
        currentContent,
        recentChanges,
        cursorPosition,
      })
    },

    // Extract insights
    extractInsights: async (strategy: string) => {
      return extractMutation.mutateAsync({ strategy })
    },

    // Analyze from all perspectives
    analyzeAllPerspectives: async (strategy: string, context?: Record<string, any>) => {
      return analyzeAllMutation.mutateAsync({
        strategy,
        context,
      })
    },

    // Batch analyze multiple strategies
    batchAnalyze: async (strategies: Array<{ id: string; content: string }>, perspective: Perspective = 'ai') => {
      return trpc.gemini.batchAnalyze.useMutation().mutateAsync({
        strategies,
        perspective,
      })
    },

    // Loading states
    isAnalyzing: analyzeMutation.isPending,
    isRecommending: recommendMutation.isPending,
    isSuggesting: suggestMutation.isPending,
    isExtracting: extractMutation.isPending,
    isAnalyzingAll: analyzeAllMutation.isPending,
  }
}

