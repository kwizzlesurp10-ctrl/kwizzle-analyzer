import { useState } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { trpc } from '@/lib/trpc'
import { Check, Copy, Sparkles } from 'lucide-react'

export default function WaitlistPage() {
  const [searchParams] = useSearchParams()
  const referralCode = searchParams.get('ref')
  const [email, setEmail] = useState('')
  const [copied, setCopied] = useState(false)

  const joinWaitlist = trpc.waitlist.join.useMutation()
  // const checkPosition = trpc.waitlist.checkPosition.useQuery(
  //   { email },
  //   { enabled: false }
  // )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await joinWaitlist.mutateAsync({ email, referralCode: referralCode || undefined })
    setEmail('')
  }

  const copyReferralLink = () => {
    const link = `${window.location.origin}/waitlist?ref=${referralCode || 'YOUR_CODE'}`
    navigator.clipboard.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <Sparkles className="w-16 h-16 text-purple-400 mx-auto mb-4" />
          <h1 className="text-4xl font-bold gradient-text mb-2">
            Join the Revolution
          </h1>
          <p className="text-gray-400">
            Get early access to VibeForge. The future of collaborative strategy starts here.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="w-full px-4 py-3 bg-white/5 border border-purple-500/20 rounded-lg focus:outline-none focus:border-pink-500 transition-colors"
          />
          <button
            type="submit"
            disabled={joinWaitlist.isPending}
            className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:from-purple-500 hover:to-pink-500 transition-all disabled:opacity-50"
          >
            {joinWaitlist.isPending ? 'Joining...' : 'Join Waitlist'}
          </button>
        </form>

        {joinWaitlist.isSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-2"
          >
            <Check className="w-5 h-5 text-green-400" />
            <span className="text-green-400">You're on the list! 🎉</span>
          </motion.div>
        )}

        {referralCode && (
          <div className="mt-6 p-4 bg-white/5 rounded-lg">
            <p className="text-sm text-gray-400 mb-2">Share your referral link:</p>
            <button
              onClick={copyReferralLink}
              className="flex items-center gap-2 text-sm text-purple-400 hover:text-pink-400 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Link
                </>
              )}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  )
}

