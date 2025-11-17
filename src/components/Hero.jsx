import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Startup Marketing Strategy Analyzer</h1>
        <p className="hero-subtitle">
          Analyze your startup's marketing strategy using hybrid analytics from chess.
          Think of moves as strategic placement, pieces as tactics.
        </p>
        <button className="cta-button">Start Analysis</button>
      </div>
    </section>
  )
}

export default Hero

