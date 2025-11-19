import { z } from 'zod'
import { router, publicProcedure, protectedProcedure } from '../trpc'
import { db } from '../db'
import { strategies, collaborations } from '../db/schema'
import { eq } from 'drizzle-orm'

export const strategyRouter = router({
  // Get all public strategies
  getAll: publicProcedure.query(async () => {
    return await db.select().from(strategies).where(eq(strategies.isPublic, true))
  }),

  // Get strategy by ID
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      const strategy = await db.select().from(strategies).where(eq(strategies.id, input.id)).limit(1)
      return strategy[0] || null
    }),

  // Create new strategy
  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1).max(200),
        description: z.string().optional(),
        content: z.string(),
        perspective: z.enum(['founder', 'investor', 'customer', 'ai']),
        isPublic: z.boolean().default(false),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const [strategy] = await db
        .insert(strategies)
        .values({
          userId: ctx.user.id,
          ...input,
          content: JSON.stringify(input.content),
        })
        .returning()

      return strategy
    }),

  // Update strategy (real-time collaboration)
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        content: z.string().optional(),
        title: z.string().optional(),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...updates } = input
      const [updated] = await db
        .update(strategies)
        .set({
          ...updates,
          updatedAt: new Date(),
        })
        .where(eq(strategies.id, id))
        .returning()

      return updated
    }),

  // Join collaboration session
  joinCollaboration: protectedProcedure
    .input(z.object({ strategyId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await db.insert(collaborations).values({
        strategyId: input.strategyId,
        userId: ctx.user.id,
        lastActive: new Date(),
      })
    }),
})

