import { z } from 'zod';
import { protectedProcedure, router } from '../trpc';
import { db } from '../../../lib/db';
import { dreams } from '../../../lib/db/schema';
import { eq } from 'drizzle-orm';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const dreamsRouter = router({
  create: protectedProcedure
    .input(z.object({ text: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const dream = await db.insert(dreams).values({
        userId: ctx.auth.userId,
        text: input.text,
      }).returning().get();

      // After creating the dream, generate art
      const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });
      const prompt = `Generate a piece of art based on this dream: ${input.text}. The art should be in the style of a surrealist painting.`;
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const imageUrl = response.text();

      // TODO: Save the generated art to the database.

      return dream;
    }),
  list: protectedProcedure.query(async ({ ctx }) => {
    return db.select().from(dreams).where(eq(dreams.userId, ctx.auth.userId));
  }),
});
