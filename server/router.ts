import { router } from './trpc'
import { strategyRouter } from './routers/strategy'
import { reputationRouter } from './routers/reputation'
import { referralRouter } from './routers/referral'
import { waitlistRouter } from './routers/waitlist'
import { paymentRouter } from './routers/payment'
import { geminiRouter } from './routers/gemini'

export const appRouter = router({
  strategy: strategyRouter,
  reputation: reputationRouter,
  referral: referralRouter,
  waitlist: waitlistRouter,
  payment: paymentRouter,
  gemini: geminiRouter,
})

export type AppRouter = typeof appRouter

