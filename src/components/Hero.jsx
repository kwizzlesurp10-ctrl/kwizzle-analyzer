import React, { useState, useEffect } from 'react'
import './Hero.css'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [currentStat, setCurrentStat] = useState(0)

  const stats = [
    { label: 'Startups Fail Due to Marketing', value: 56, suffix: '%' },
    { label: 'Lack Professional Websites', value: 36, suffix: '%' },
    { label: 'Face Budget Constraints', value: 56.9, suffix: '%' }
  ]

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <div className={`hero-content ${isVisible ? 'visible' : ''}`}>
        <div className="hero-badge">
          <span className="badge-text">🚀 AI-Powered Marketing Insights</span>
        </div>

        <h1 className="hero-title">
          <span className="title-main">Startup Marketing</span>
          <span className="title-accent">Strategy Analyzer</span>
        </h1>

        <p className="hero-subtitle">
          Transform your marketing strategy with chess-inspired analytics.
          Think of moves as strategic placement, pieces as tactics, and win the startup game.
        </p>

        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">
              {stats[currentStat].value}<span className="stat-suffix">{stats[currentStat].suffix}</span>
            </div>
            <div className="stat-label">{stats[currentStat].label}</div>
          </div>
        </div>

        <div className="hero-actions">
          <button
            className="cta-button primary"
            onClick={() => scrollToSection('perspectives')}
          >
            Start Free Analysis
            <span className="button-arrow">→</span>
          </button>
          <button
            className="cta-button secondary"
            onClick={() => scrollToSection('pricing')}
          >
            View Pricing
          </button>
        </div>

        <div className="hero-scroll-indicator">
          <div className="scroll-text">Scroll to explore</div>
          <div className="scroll-line"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero

