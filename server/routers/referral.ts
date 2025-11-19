import { z } from 'zod'
import { router, publicProcedure, protectedProcedure } from '../trpc'
import { db } from '../db'
import { referrals, users } from '../db/schema'
import { eq } from 'drizzle-orm'
import { createId } from '@paralleldrive/cuid2'

export const referralRouter = router({
  // Get my referral code
  getMyCode: protectedProcedure.query(async ({ ctx }) => {
    const [user] = await db.select().from(users).where(eq(users.id, ctx.user.id)).limit(1)
    return { code: user?.referralCode || null }
  }),

  // Generate referral code
  generateCode: protectedProcedure.mutation(async ({ ctx }) => {
    const code = `VIBE-${createId().slice(0, 8).toUpperCase()}`
    await db
      .update(users)
      .set({ referralCode: code })
      .where(eq(users.id, ctx.user.id))
    return { code }
  }),

  // Track referral signup
  trackSignup: publicProcedure
    .input(z.object({ referralCode: z.string() }))
    .mutation(async ({ input }) => {
      // Find referrer
      const [referrer] = await db
        .select()
        .from(users)
        .where(eq(users.referralCode, input.referralCode))
        .limit(1)

      if (referrer) {
        await db.insert(referrals).values({
          referrerId: referrer.id,
          referralCode: input.referralCode,
          status: 'pending',
        })
      }
    }),

  // Get referral stats
  getStats: protectedProcedure.query(async ({ ctx }) => {
    const myReferrals = await db
      .select()
      .from(referrals)
      .where(eq(referrals.referrerId, ctx.user.id))

    return {
      total: myReferrals.length,
      completed: myReferrals.filter((r) => r.status === 'completed').length,
      pending: myReferrals.filter((r) => r.status === 'pending').length,
    }
  }),
})

