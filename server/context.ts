import { inferAsyncReturnType } from '@trpc/server'
import { clerkClient } from '@clerk/clerk-sdk-node'

export async function createContext(opts: { req: any; res: any }) {
  // @cursor: extract auth token from headers
  const authHeader = opts.req.headers.authorization
  let user = null

  if (authHeader) {
    try {
      const token = authHeader.replace('Bearer ', '')
      // Verify with Clerk
      // user = await clerkClient.verifyToken(token)
    } catch (error) {
      // Invalid token, continue without user
    }
  }

  return {
    user,
    req: opts.req,
    res: opts.res,
  }
}

export type Context = inferAsyncReturnType<typeof createContext>

