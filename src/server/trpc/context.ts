import { getAuth } from '@clerk/clerk-sdk-node';
import * as trpcExpress from '@trpc/server/adapters/express';

export const createContext = ({
  req,
  res,
}: trpcExpress.CreateExpressContextOptions) => {
  const { userId } = getAuth(req);

  return {
    req,
    res,
    auth: {
      userId,
    },
  };
};

export type Context = Awaited<ReturnType<typeof createContext>>;
