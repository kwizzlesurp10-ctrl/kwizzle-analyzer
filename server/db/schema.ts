import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core'
import { createId } from '@paralleldrive/cuid2'

// Users table (synced with Clerk)
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  clerkId: text('clerk_id').notNull().unique(),
  email: text('email').notNull(),
  username: text('username'),
  reputation: integer('reputation').default(0).notNull(),
  referralCode: text('referral_code').unique(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
})

// Strategies table
export const strategies = sqliteTable('strategies', {
  id: text('id').primaryKey().$defaultFn(() => createId()),
  userId: text('user_id').notNull().references(() => users.id),
  title: text('title').notNull(),
  description: text('description'),
  content: text('content').notNull(), // JSON string of strategy data
  perspective: text('perspective').notNull(), // 'founder' | 'investor' | 'customer' | 'ai'
  isPublic: integer('is_public', { mode: 'boolean' }).default(false),
  viewCount: integer('view_count').default(0),
  likeCount: integer('like_count').default(0),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
})

// Collaborations (real-time editing sessions)
export const collaborations = sqliteTable('collaborations', {
  id: text('id').primaryKey().$defaultFn(() => createId()),
  strategyId: text('strategy_id').notNull().references(() => strategies.id),
  userId: text('user_id').notNull().references(() => users.id),
  cursorPosition: text('cursor_position'), // JSON string
  lastActive: integer('last_active', { mode: 'timestamp' }).notNull(),
})

// Reputation transactions
export const reputationTransactions = sqliteTable('reputation_transactions', {
  id: text('id').primaryKey().$defaultFn(() => createId()),
  userId: text('user_id').notNull().references(() => users.id),
  amount: integer('amount').notNull(),
  reason: text('reason').notNull(),
  metadata: text('metadata'), // JSON string
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// Referrals
export const referrals = sqliteTable('referrals', {
  id: text('id').primaryKey().$defaultFn(() => createId()),
  referrerId: text('referrer_id').notNull().references(() => users.id),
  referredId: text('referred_id').references(() => users.id),
  referralCode: text('referral_code').notNull(),
  status: text('status').notNull().default('pending'), // 'pending' | 'completed'
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// Waitlist
export const waitlist = sqliteTable('waitlist', {
  id: text('id').primaryKey().$defaultFn(() => createId()),
  email: text('email').notNull().unique(),
  referralCode: text('referral_code'),
  position: integer('position'),
  invitedAt: integer('invited_at', { mode: 'timestamp' }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// Subscriptions
export const subscriptions = sqliteTable('subscriptions', {
  id: text('id').primaryKey().$defaultFn(() => createId()),
  userId: text('user_id').notNull().references(() => users.id),
  stripeCustomerId: text('stripe_customer_id'),
  stripeSubscriptionId: text('stripe_subscription_id'),
  plan: text('plan').notNull(), // 'free' | 'basic' | 'professional' | 'enterprise'
  status: text('status').notNull(), // 'active' | 'canceled' | 'past_due'
  currentPeriodEnd: integer('current_period_end', { mode: 'timestamp' }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
})

