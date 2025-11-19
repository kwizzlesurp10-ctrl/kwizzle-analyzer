import { createHTTPServer } from '@trpc/server/adapters/standalone'
import { appRouter } from './router'
import { createContext } from './context'

// @cursor: add rate limiting middleware
const server = createHTTPServer({
  router: appRouter,
  createContext,
})

const PORT = process.env.PORT || 3001

server.listen(PORT, () => {
  console.log(`🔥 VibeForge server running on port ${PORT}`)
})

