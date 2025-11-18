import React, { useState, useEffect, useRef } from 'react'
import './PainPoints.css'

const PainPoints = () => {
  const [visibleCards, setVisibleCards] = useState([])
  const [animatedStats, setAnimatedStats] = useState({})
  const sectionRef = useRef(null)

  const painPoints = [
    {
      id: 'budget',
      title: 'Budget Constraints',
      stat: 56.9,
      suffix: '%',
      description: 'of startups facing limited marketing teams struggle with resource allocation and campaign optimization.',
      icon: '💰',
      color: '#ff6b6b',
      impact: 'Critical',
      solutions: [
        'Prioritize cost-effective social media tactics',
        'Leverage free marketing tools and platforms',
        'Focus on high-ROI content marketing',
        'Build strategic partnerships for cross-promotion'
      ]
    },
    {
      id: 'acquisition',
      title: 'Poor Customer Acquisition',
      stat: 29,
      suffix: '%',
      description: 'of failures due to marketing issues stem from ineffective customer acquisition strategies.',
      icon: '🎯',
      color: '#4ecdc4',
      impact: 'High',
      solutions: [
        'Implement data-driven targeting strategies',
        'Optimize conversion funnels and landing pages',
        'Use A/B testing for marketing campaigns',
        'Develop compelling value propositions'
      ]
    },
    {
      id: 'visibility',
      title: 'Low Visibility',
      stat: 36,
      suffix: '%',
      description: 'of startups lack websites, leading to low visibility and missed opportunities.',
      icon: '🌐',
      color: '#45b7d1',
      impact: 'Medium',
      solutions: [
        'Build a professional, mobile-responsive website',
        'Implement comprehensive SEO strategies',
        'Establish presence on relevant social platforms',
        'Create consistent brand messaging across channels'
      ]
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleCards(prev => [...prev, index])
            }, index * 200)
          }
        })
      },
      { threshold: 0.2 }
    )

    const cards = document.querySelectorAll('.pain-point-card')
    cards.forEach(card => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    visibleCards.forEach(index => {
      const point = painPoints[index]
      if (point && !animatedStats[point.id]) {
        animateStat(point.id, point.stat)
      }
    })
  }, [visibleCards, animatedStats, painPoints])

  const animateStat = (id, targetValue) => {
    let currentValue = 0
    const increment = targetValue / 60 // 60 frames for smooth animation
    const timer = setInterval(() => {
      currentValue += increment
      if (currentValue >= targetValue) {
        currentValue = targetValue
        clearInterval(timer)
      }
      setAnimatedStats(prev => ({
        ...prev,
        [id]: Math.round(currentValue * 10) / 10
      }))
    }, 16)
  }

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'Critical': return '#ff4757'
      case 'High': return '#ffa726'
      case 'Medium': return '#4caf50'
      default: return '#666'
    }
  }

  return (
    <section className="pain-points" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Key Customer Pain Points</h2>
          <p className="section-subtitle">
            Understanding the critical challenges that impact startup marketing success
          </p>
        </div>

        <div className="pain-points-grid">
          {painPoints.map((point, index) => (
            <div
              key={point.id}
              className={`pain-point-card ${visibleCards.includes(index) ? 'visible' : ''}`}
              style={{
                '--card-color': point.color,
                '--impact-color': getImpactColor(point.impact),
                animationDelay: `${index * 0.2}s`
              }}
            >
              <div className="card-header">
                <div className="pain-point-icon" style={{ backgroundColor: point.color }}>
                  {point.icon}
                </div>
                <div className="impact-badge" style={{ backgroundColor: getImpactColor(point.impact) }}>
                  {point.impact}
                </div>
              </div>

              <div className="stat-section">
                <div className="stat-display">
                  <span className="stat-number">
                    {animatedStats[point.id] !== undefined ? animatedStats[point.id] : 0}
                  </span>
                  <span className="stat-suffix">{point.suffix}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${animatedStats[point.id] || 0}%`,
                      backgroundColor: point.color
                    }}
                  ></div>
                </div>
              </div>

              <h3 className="pain-point-title">{point.title}</h3>
              <p className="pain-point-description">{point.description}</p>

              <div className="solutions-section">
                <h4>Solutions & Strategies</h4>
                <ul className="solutions-list">
                  {point.solutions.map((solution, idx) => (
                    <li key={idx} className="solution-item">
                      <span className="solution-check">✓</span>
                      {solution}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-actions">
                <button className="learn-more-btn" style={{ borderColor: point.color, color: point.color }}>
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="pain-points-insight">
          <div className="insight-card">
            <div className="insight-icon">💡</div>
            <h3>Strategic Opportunity</h3>
            <p>
              By addressing these pain points proactively, startups can significantly improve their
              marketing effectiveness and increase their chances of long-term success.
            </p>
            <div className="insight-stats">
              <div className="insight-stat">
                <span className="stat-value">3x</span>
                <span className="stat-desc">Higher success rate</span>
              </div>
              <div className="insight-stat">
                <span className="stat-value">50%</span>
                <span className="stat-desc">Cost reduction</span>
              </div>
              <div className="insight-stat">
                <span className="stat-value">2x</span>
                <span className="stat-desc">Faster growth</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PainPoints

