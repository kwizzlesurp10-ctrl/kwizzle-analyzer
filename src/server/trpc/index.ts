import { publicProcedure, router } from './trpc';
import { dreamsRouter } from './routers/dreams';
import { usersRouter } from './routers/users';

export const appRouter = router({
  healthcheck: publicProcedure.query(() => 'yay!'),
  dreams: dreamsRouter,
  users: usersRouter,
});

export type AppRouter = typeof appRouter;
