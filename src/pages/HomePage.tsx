import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'
import { ArrowRight, Users, Zap, TrendingUp, Sparkles } from 'lucide-react'
import { trpc } from '@/lib/trpc'

export default function HomePage() {
  const { isSignedIn } = useUser()
  const { data: stats } = trpc.strategy.getAll.useQuery()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text">
            VibeForge
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Where startup strategy becomes multiplayer. Co-create, collaborate, and
            conquer with AI-powered insights and soulbound reputation.
          </p>
          <div className="flex gap-4 justify-center">
            {isSignedIn ? (
              <Link
                to="/dashboard"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-lg font-semibold hover:from-purple-500 hover:to-pink-500 transition-all flex items-center gap-2"
              >
                Go to Dashboard
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <Link
                to="/waitlist"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-lg font-semibold hover:from-purple-500 hover:to-pink-500 transition-all flex items-center gap-2"
              >
                Join the Revolution
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          <div className="p-6 bg-white/5 rounded-lg backdrop-blur-sm border border-purple-500/20">
            <Users className="w-8 h-8 text-purple-400 mb-2 mx-auto" />
            <div className="text-3xl font-bold gradient-text">{stats?.length || 0}</div>
            <div className="text-gray-400">Active Strategies</div>
          </div>
          <div className="p-6 bg-white/5 rounded-lg backdrop-blur-sm border border-purple-500/20">
            <Zap className="w-8 h-8 text-pink-400 mb-2 mx-auto" />
            <div className="text-3xl font-bold gradient-text">∞</div>
            <div className="text-gray-400">Reputation Points</div>
          </div>
          <div className="p-6 bg-white/5 rounded-lg backdrop-blur-sm border border-purple-500/20">
            <TrendingUp className="w-8 h-8 text-red-400 mb-2 mx-auto" />
            <div className="text-3xl font-bold gradient-text">100%</div>
            <div className="text-gray-400">Viral Growth</div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
          Why VibeForge Hits Different
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: Sparkles,
              title: 'Real-Time Collaboration',
              desc: 'Multiple users editing strategies simultaneously. Like Google Docs, but for startup strategy.',
            },
            {
              icon: Zap,
              title: 'AI Co-Pilots',
              desc: 'Not chatbots. Actual AI agents that participate in strategy sessions and learn from the community.',
            },
            {
              icon: TrendingUp,
              title: 'Soulbound Reputation',
              desc: 'Every contribution earns reputation tokens that follow you forever. Top contributors get real rewards.',
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-white/5 rounded-lg backdrop-blur-sm border border-purple-500/20 hover:border-pink-500/50 transition-all"
            >
              <feature.icon className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

