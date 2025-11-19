import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'
import { Toaster } from '@/components/ui/toaster'
import HomePage from '@/pages/HomePage'
import StrategyBuilder from '@/pages/StrategyBuilder'
import Dashboard from '@/pages/Dashboard'
import WaitlistPage from '@/pages/WaitlistPage'
import Navbar from '@/components/Navbar'

function App() {
  const { isLoaded, isSignedIn } = useUser()

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/waitlist" element={<WaitlistPage />} />
          {isSignedIn && (
            <>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/strategy/:id?" element={<StrategyBuilder />} />
            </>
          )}
        </Routes>
        <Toaster />
      </div>
    </BrowserRouter>
  )
}

export default App

