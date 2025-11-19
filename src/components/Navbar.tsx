import { Link } from 'react-router-dom'
import { useUser, SignInButton, UserButton } from '@clerk/clerk-react'
import { Sparkles, Zap } from 'lucide-react'

export default function Navbar() {
  const { isSignedIn } = useUser()

  return (
    <nav className="border-b border-purple-500/20 backdrop-blur-lg bg-black/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Sparkles className="w-6 h-6 text-purple-400 group-hover:text-pink-400 transition-colors" />
          <span className="text-xl font-bold gradient-text">VibeForge</span>
        </Link>

        <div className="flex items-center gap-4">
          {isSignedIn ? (
            <>
              <Link
                to="/dashboard"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                Dashboard
              </Link>
              <Link
                to="/strategy"
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all"
              >
                <Zap className="w-4 h-4" />
                <span>New Strategy</span>
              </Link>
              <UserButton afterSignOutUrl="/" />
            </>
          ) : (
            <>
              <Link
                to="/waitlist"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                Join Waitlist
              </Link>
              <SignInButton mode="modal">
                <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all">
                  Sign In
                </button>
              </SignInButton>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

