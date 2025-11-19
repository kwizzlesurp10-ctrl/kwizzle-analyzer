import { z } from 'zod'
import { router, protectedProcedure } from '../trpc'
import { db } from '../db'
import { reputationTransactions, users } from '../db/schema'
import { eq, desc } from 'drizzle-orm'

export const reputationRouter = router({
  // Get user reputation
  getMyReputation: protectedProcedure.query(async ({ ctx }) => {
    const [user] = await db.select().from(users).where(eq(users.id, ctx.user.id)).limit(1)
    return { reputation: user?.reputation || 0 }
  }),

  // Get reputation history
  getHistory: protectedProcedure
    .input(z.object({ limit: z.number().default(50) }))
    .query(async ({ ctx, input }) => {
      return await db
        .select()
        .from(reputationTransactions)
        .where(eq(reputationTransactions.userId, ctx.user.id))
        .orderBy(desc(reputationTransactions.createdAt))
        .limit(input.limit)
    }),

  // Award reputation (internal use)
  award: protectedProcedure
    .input(
      z.object({
        userId: z.string(),
        amount: z.number(),
        reason: z.string(),
        metadata: z.record(z.any()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      // Update user reputation
      await db
        .update(users)
        .set({
          reputation: db.$count(users.reputation).plus(input.amount),
        })
        .where(eq(users.id, input.userId))

      // Create transaction record
      await db.insert(reputationTransactions).values({
        userId: input.userId,
        amount: input.amount,
        reason: input.reason,
        metadata: JSON.stringify(input.metadata || {}),
      })
    }),
})

