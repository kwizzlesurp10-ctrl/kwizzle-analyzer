import React, { useState, useEffect } from 'react'
import './Perspectives.css'

const Perspectives = () => {
  const [activeCard, setActiveCard] = useState(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.querySelector('.perspectives')
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  const perspectives = [
    {
      id: 'customer',
      icon: '👤',
      title: 'Customer View',
      shortDesc: 'Understand pricing strategies and value propositions',
      fullDesc: 'From a customer facing high costs, understand pricing strategies and value propositions that drive conversion and retention. Analyze customer journey, pain points, and decision-making factors.',
      benefits: ['Conversion optimization', 'Retention strategies', 'Value proposition testing'],
      color: '#667eea'
    },
    {
      id: 'competitor',
      icon: '🔍',
      title: 'Competitor Analysis',
      shortDesc: 'Identify market gaps and positioning opportunities',
      fullDesc: 'A competitor exploring weaknesses reveals market gaps and opportunities for strategic positioning and differentiation. Understand competitive landscape and market positioning.',
      benefits: ['Market gap identification', 'Competitive positioning', 'Strategic differentiation'],
      color: '#764ba2'
    },
    {
      id: 'investor',
      icon: '💰',
      title: 'Investor Perspective',
      shortDesc: 'Evaluate marketing efficiency and ROI',
      fullDesc: 'An investor worried about ROI evaluates marketing efficiency, customer acquisition costs, and long-term growth potential. Focus on financial metrics and scalability.',
      benefits: ['ROI optimization', 'Cost efficiency', 'Growth potential analysis'],
      color: '#f093fb'
    }
  ]

  return (
    <section className={`perspectives ${isVisible ? 'visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Multiple Perspectives Analysis</h2>
          <p className="section-subtitle">
            Analyze your startup from three critical viewpoints to uncover comprehensive insights
          </p>
        </div>

        <div className="perspectives-grid">
          {perspectives.map((perspective, index) => (
            <div
              key={perspective.id}
              className={`perspective-card ${activeCard === perspective.id ? 'active' : ''}`}
              onClick={() => setActiveCard(activeCard === perspective.id ? null : perspective.id)}
              style={{
                '--card-color': perspective.color,
                animationDelay: `${index * 0.2}s`
              }}
            >
              <div className="card-header">
                <div className="perspective-icon" style={{ backgroundColor: perspective.color }}>
                  {perspective.icon}
                </div>
                <div className="expand-indicator">
                  {activeCard === perspective.id ? '−' : '+'}
                </div>
              </div>

              <h3>{perspective.title}</h3>
              <p className="short-description">{perspective.shortDesc}</p>

              <div className={`card-details ${activeCard === perspective.id ? 'expanded' : ''}`}>
                <p className="full-description">{perspective.fullDesc}</p>

                <div className="benefits-section">
                  <h4>Key Benefits:</h4>
                  <ul className="benefits-list">
                    {perspective.benefits.map((benefit, idx) => (
                      <li key={idx} className="benefit-item">
                        <span className="benefit-check">✓</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="explore-button" style={{ backgroundColor: perspective.color }}>
                  Explore {perspective.title}
                </button>
              </div>

              <div className="card-overlay" style={{ backgroundColor: perspective.color }}></div>
            </div>
          ))}
        </div>

        <div className="perspectives-summary">
          <div className="summary-card">
            <h3>🎯 Integrated Analysis</h3>
            <p>
              Combine insights from all three perspectives to create a comprehensive marketing strategy
              that addresses customer needs, competitive positioning, and financial viability.
            </p>
            <div className="summary-stats">
              <div className="stat">
                <span className="stat-number">3</span>
                <span className="stat-label">Perspectives</span>
              </div>
              <div className="stat">
                <span className="stat-number">360°</span>
                <span className="stat-label">Analysis</span>
              </div>
              <div className="stat">
                <span className="stat-number">∞</span>
                <span className="stat-label">Insights</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Perspectives

