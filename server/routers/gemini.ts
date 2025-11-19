import { z } from 'zod'
import { router, protectedProcedure } from '../trpc'
import {
  analyzeStrategy,
  generateRecommendations,
  getRealtimeSuggestions,
  extractInsights,
  streamAnalysis,
  type Perspective,
} from '../services/gemini'

export const geminiRouter = router({
  // Analyze strategy from specific perspective (enhanced)
  analyze: protectedProcedure
    .input(
      z.object({
        strategy: z.string().min(10).max(50000),
        perspective: z.enum(['founder', 'investor', 'customer', 'ai']).default('ai'),
        context: z.record(z.any()).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return await analyzeStrategy(
        input.strategy,
        input.perspective as Perspective,
        input.context,
        ctx.user?.id
      )
    }),

  // Generate recommendations (enhanced)
  recommend: protectedProcedure
    .input(
      z.object({
        strategy: z.string().min(10).max(50000),
        focusArea: z.string().optional(),
        userReputation: z.number().default(0),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Get user reputation from context if available
      const reputation = input.userReputation || 0
      return await generateRecommendations(
        input.strategy,
        input.focusArea,
        reputation,
        ctx.user?.id
      )
    }),

  // Get real-time suggestions (enhanced with debouncing)
  suggest: protectedProcedure
    .input(
      z.object({
        currentContent: z.string(),
        recentChanges: z.string().optional(),
        cursorPosition: z.number().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return await getRealtimeSuggestions(
        input.currentContent,
        input.recentChanges,
        input.cursorPosition,
        ctx.user?.id
      )
    }),

  // Extract insights (enhanced)
  extractInsights: protectedProcedure
    .input(
      z.object({
        strategy: z.string().min(10).max(50000),
      })
    )
    .mutation(async ({ input }) => {
      return await extractInsights(input.strategy)
    }),

  // Multi-perspective analysis (all perspectives at once)
  analyzeAll: protectedProcedure
    .input(
      z.object({
        strategy: z.string().min(10).max(50000),
        context: z.record(z.any()).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const perspectives: Perspective[] = ['founder', 'investor', 'customer', 'ai']
      const analyses = await Promise.all(
        perspectives.map((p) => 
          analyzeStrategy(input.strategy, p, input.context, ctx.user?.id)
        )
      )

      return {
        founder: analyses[0],
        investor: analyses[1],
        customer: analyses[2],
        ai: analyses[3],
        summary: {
          averageScore: analyses.reduce((sum, a) => sum + (a.score || 0), 0) / analyses.length,
          strongestPerspective: analyses.reduce((max, a) => 
            (a.score || 0) > (max.score || 0) ? a : max
          ).perspective,
        },
      }
    }),

  // Batch analyze multiple strategies
  batchAnalyze: protectedProcedure
    .input(
      z.object({
        strategies: z.array(z.object({
          id: z.string(),
          content: z.string().min(10),
        })).min(1).max(5),
        perspective: z.enum(['founder', 'investor', 'customer', 'ai']).default('ai'),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const results = await Promise.all(
        input.strategies.map(async (s) => ({
          id: s.id,
          analysis: await analyzeStrategy(
            s.content,
            input.perspective as Perspective,
            undefined,
            ctx.user?.id
          ),
        }))
      )

      return {
        results,
        comparison: {
          highestScore: Math.max(...results.map(r => r.analysis.score || 0)),
          averageScore: results.reduce((sum, r) => sum + (r.analysis.score || 0), 0) / results.length,
        },
      }
    }),

  // Get analysis history (cached analyses)
  getCacheStats: protectedProcedure.query(async () => {
    const { cacheUtils } = await import('../services/gemini')
    return {
      cacheSize: cacheUtils.size(),
      message: 'Cache statistics',
    }
  }),
})
