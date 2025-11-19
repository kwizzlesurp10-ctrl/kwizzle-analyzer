import { z } from 'zod'
import { router, protectedProcedure } from '../trpc'
import Stripe from 'stripe'
import { db } from '../db'
import { subscriptions } from '../db/schema'
import { eq } from 'drizzle-orm'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-12-18.acacia',
})

export const paymentRouter = router({
  // Create checkout session
  createCheckout: protectedProcedure
    .input(
      z.object({
        plan: z.enum(['basic', 'professional', 'enterprise']),
        successUrl: z.string(),
        cancelUrl: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const prices = {
        basic: process.env.STRIPE_PRICE_BASIC || '',
        professional: process.env.STRIPE_PRICE_PROFESSIONAL || '',
        enterprise: process.env.STRIPE_PRICE_ENTERPRISE || '',
      }

      const session = await stripe.checkout.sessions.create({
        customer_email: ctx.user.email,
        mode: 'subscription',
        payment_method_types: ['card'],
        line_items: [
          {
            price: prices[input.plan],
            quantity: 1,
          },
        ],
        success_url: input.successUrl,
        cancel_url: input.cancelUrl,
      })

      return { url: session.url }
    }),

  // Get subscription status
  getSubscription: protectedProcedure.query(async ({ ctx }) => {
    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, ctx.user.id))
      .limit(1)

    return subscription || null
  }),
})

