import { z } from 'zod'
import { router, publicProcedure } from '../trpc'
import { db } from '../db'
import { waitlist } from '../db/schema'
import { eq, count } from 'drizzle-orm'

export const waitlistRouter = router({
  // Join waitlist
  join: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        referralCode: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      // Get current position
      const [result] = await db.select({ count: count() }).from(waitlist)
      const position = (result?.count || 0) + 1

      await db.insert(waitlist).values({
        email: input.email,
        referralCode: input.referralCode,
        position,
      })

      return { position, message: 'You\'re on the list! 🎉' }
    }),

  // Check waitlist position
  checkPosition: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .query(async ({ input }) => {
      const [entry] = await db
        .select()
        .from(waitlist)
        .where(eq(waitlist.email, input.email))
        .limit(1)

      return entry || null
    }),
})

