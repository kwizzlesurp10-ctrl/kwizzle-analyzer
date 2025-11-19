# 🚀 VibeForge Setup Guide

## Quick Start (60 seconds)

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env

# 3. Fill in your API keys in .env (see below)

# 4. Generate database migrations
npm run db:generate

# 5. Run migrations
npm run db:migrate

# 6. Start dev server (frontend + backend)
npm run dev
# In another terminal:
npm run server:dev
```

## Environment Variables

### Required Services

1. **Clerk** (Auth)
   - Sign up at https://clerk.com
   - Add `VITE_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`

2. **Turso** (Database)
   - Sign up at https://turso.tech
   - Create database, add `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`

3. **Stripe** (Payments)
   - Sign up at https://stripe.com
   - Add `STRIPE_SECRET_KEY` and create price IDs

4. **Resend** (Email) - Optional
   - Sign up at https://resend.com
   - Add `RESEND_API_KEY`

5. **Upstash Redis** (Rate Limiting) - Optional
   - Sign up at https://upstash.com
   - Add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`

## Project Structure

```
vibeforge/
├── src/                    # Frontend React app
│   ├── components/         # UI components
│   ├── pages/              # Route pages
│   ├── lib/                # Utilities (trpc, utils)
│   └── main.tsx            # Entry point
├── server/                 # Backend tRPC server
│   ├── routers/            # tRPC routers
│   ├── db/                 # Database schema & migrations
│   └── index.ts            # Server entry
├── public/                 # Static assets
└── dist/                   # Build output
```

## Key Features Implemented

✅ React 19 + TypeScript 5.6
✅ Tailwind 4 + Custom animations
✅ tRPC 11 backend-for-frontend
✅ Drizzle ORM + Turso SQLite
✅ Clerk authentication
✅ Stripe payments integration
✅ Real-time collaboration (structure ready)
✅ Viral referral system
✅ Waitlist with position tracking
✅ Reputation system
✅ Dark mode UI
✅ Framer Motion animations
✅ Vercel deployment ready

## Next Steps

1. **Add Real-Time WebSockets**
   - Install `@trpc/server/adapters/ws` for WebSocket support
   - Add collaboration cursor tracking

2. **Enhance AI Co-Pilot**
   - Integrate OpenAI/Anthropic API
   - Add real-time strategy suggestions

3. **Add More Animations**
   - Three.js 3D elements
   - GSAP scroll animations
   - Particle effects

4. **Deploy**
   ```bash
   npm run deploy
   ```

## Troubleshooting

- **Build errors**: Make sure all dependencies are installed
- **Database errors**: Run migrations with `npm run db:migrate`
- **Auth errors**: Check Clerk keys in `.env`
- **Type errors**: Run `npm run type-check`

## Support

Check `.cursorrules` for coding standards and patterns.

---

**Built with 🔥 in 2025**

