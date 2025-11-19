import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { trpc } from '@/lib/trpc'
import { motion } from 'framer-motion'
import { Save, Users, Sparkles } from 'lucide-react'
import AICoPilot from '@/components/AICoPilot'

export default function StrategyBuilder() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [perspective, setPerspective] = useState<'founder' | 'investor' | 'customer' | 'ai'>('founder')

  const { data: strategy } = trpc.strategy.getById.useQuery(
    { id: id! },
    { enabled: !!id }
  )
  const createStrategy = trpc.strategy.create.useMutation()
  const updateStrategy = trpc.strategy.update.useMutation()
  const joinCollab = trpc.strategy.joinCollaboration.useMutation()

  useEffect(() => {
    if (strategy) {
      setTitle(strategy.title)
      setContent(JSON.parse(strategy.content))
      setPerspective(strategy.perspective as any)
    }
  }, [strategy])

  useEffect(() => {
    if (id) {
      joinCollab.mutate({ strategyId: id })
    }
  }, [id])

  const handleSave = async () => {
    if (id) {
      await updateStrategy.mutateAsync({ id, title, content })
    } else {
      const newStrategy = await createStrategy.mutateAsync({
        title,
        content,
        perspective,
        isPublic: false,
      })
      navigate(`/strategy/${newStrategy.id}`)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold gradient-text">Strategy Builder</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Users className="w-4 h-4" />
              <span>3 collaborators</span>
            </div>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
          </div>
        </div>

        <div className="mb-4">
          <select
            value={perspective}
            onChange={(e) => setPerspective(e.target.value as any)}
            className="px-4 py-2 bg-white/5 border border-purple-500/20 rounded-lg focus:outline-none focus:border-pink-500"
          >
            <option value="founder">Founder Perspective</option>
            <option value="investor">Investor Perspective</option>
            <option value="customer">Customer Perspective</option>
            <option value="ai">AI Co-Pilot</option>
          </select>
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Strategy title..."
          className="w-full px-4 py-3 bg-white/5 border border-purple-500/20 rounded-lg mb-4 focus:outline-none focus:border-pink-500 text-xl font-semibold"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start building your strategy... Collaborate in real-time with your team and AI co-pilots."
          className="w-full h-96 px-4 py-3 bg-white/5 border border-purple-500/20 rounded-lg focus:outline-none focus:border-pink-500 resize-none"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg flex items-start gap-3"
        >
          <Sparkles className="w-5 h-5 text-purple-400 mt-0.5" />
          <div>
            <p className="text-sm font-semibold mb-1">AI Co-Pilot Active</p>
            <p className="text-xs text-gray-400">
              Your AI co-pilot is analyzing your strategy and will suggest improvements in real-time.
            </p>
          </div>
        </motion.div>
      </div>

      {/* AI Co-Pilot Component */}
      <AICoPilot
        strategyContent={content}
        perspective={perspective}
        autoSuggest={true}
        onSuggestionClick={(suggestion) => {
          setContent((prev) => prev + '\n\n' + suggestion)
        }}
      />
    </div>
  )
}

