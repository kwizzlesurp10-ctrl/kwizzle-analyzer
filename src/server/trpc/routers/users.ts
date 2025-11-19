import { protectedProcedure, router } from '../trpc';
import { db } from '../../../lib/db';
import { users } from '../../../lib/db/schema';
import { eq } from 'drizzle-orm';

export const usersRouter = router({
  me: protectedProcedure.query(async ({ ctx }) => {
    const user = await db.select().from(users).where(eq(users.id, ctx.auth.userId)).get();
    return user;
  }),
});
