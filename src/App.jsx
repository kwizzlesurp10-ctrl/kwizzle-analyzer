import React, { useState } from 'react'
import './App.css'
import Hero from './components/Hero'
import Perspectives from './components/Perspectives'
import PainPoints from './components/PainPoints'
import DataInsights from './components/DataInsights'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

function App() {
  const [selectedTier, setSelectedTier] = useState(null)

  return (
    <div className="App">
      <Hero />
      <Perspectives />
      <PainPoints />
      <DataInsights />
      <Pricing selectedTier={selectedTier} setSelectedTier={setSelectedTier} />
      <Footer />
    </div>
  )
}

export default App

