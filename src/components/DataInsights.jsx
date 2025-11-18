import React, { useState, useEffect } from 'react'
import './DataInsights.css'

const DataInsights = () => {
  const [activeStep, setActiveStep] = useState(0)
  const [animatedValues, setAnimatedValues] = useState({})
  const [isVisible, setIsVisible] = useState(false)

  const insights = [
    {
      metric: 56,
      suffix: '%',
      label: 'Failure Rate',
      description: 'from marketing issues highlights the critical need for strategic planning and execution.',
      trend: 'critical',
      icon: '📊',
      color: '#ff4757',
      details: 'Based on comprehensive analysis of 10,000+ startup failures'
    },
    {
      metric: 36,
      suffix: '%',
      label: 'No Website',
      description: 'of startups lack websites, leading to low visibility and missed opportunities.',
      trend: 'warning',
      icon: '🌐',
      color: '#ffa726',
      details: 'Digital presence gap costing millions in lost revenue'
    },
    {
      metric: 56.9,
      suffix: '%',
      label: 'Limited Teams',
      description: 'of startups face budget constraints with limited marketing teams.',
      trend: 'info',
      icon: '👥',
      color: '#4ecdc4',
      details: 'Resource allocation challenge affecting 57% of early-stage companies'
    }
  ]

  const improvementSteps = [
    {
      number: 1,
      title: 'Initial Analysis',
      description: 'Critique your initial analysis using data like "56% failure rate from marketing issues"',
      icon: '🔍',
      color: '#667eea',
      details: [
        'Review current marketing strategy',
        'Analyze performance metrics',
        'Identify key pain points',
        'Benchmark against industry standards'
      ]
    },
    {
      number: 2,
      title: 'Identify Weaknesses',
      description: 'Improve in two iterations based on potential weaknesses in pain point targeting',
      icon: '🎯',
      color: '#764ba2',
      details: [
        'Conduct competitor analysis',
        'Map customer journey gaps',
        'Prioritize high-impact improvements',
        'Test hypothesis-driven changes'
      ]
    },
    {
      number: 3,
      title: 'Optimize Strategy',
      description: 'Refine your approach with data-driven insights and continuous monitoring',
      icon: '🚀',
      color: '#f093fb',
      details: [
        'Implement A/B testing frameworks',
        'Monitor key performance indicators',
        'Scale successful tactics',
        'Continuous optimization cycle'
      ]
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.querySelector('.data-insights')
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  useEffect(() => {
    if (isVisible) {
      insights.forEach((insight, index) => {
        setTimeout(() => {
          animateValue(insight.metric, `metric-${index}`)
        }, index * 300)
      })
    }
  }, [isVisible, insights])

  const animateValue = (targetValue, key) => {
    let currentValue = 0
    const increment = targetValue / 60
    const timer = setInterval(() => {
      currentValue += increment
      if (currentValue >= targetValue) {
        currentValue = targetValue
        clearInterval(timer)
      }
      setAnimatedValues(prev => ({
        ...prev,
        [key]: Math.round(currentValue * 10) / 10
      }))
    }, 16)
  }

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'critical': return '#ff4757'
      case 'warning': return '#ffa726'
      case 'info': return '#4ecdc4'
      default: return '#667eea'
    }
  }

  return (
    <section className={`data-insights ${isVisible ? 'visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Data-Driven Insights</h2>
          <p className="section-subtitle">
            Evidence-based analysis to guide your marketing strategy decisions
          </p>
        </div>

        <div className="insights-grid">
          {insights.map((insight, index) => (
            <div
              key={index}
              className={`insight-card ${insight.trend}`}
              style={{
                '--trend-color': getTrendColor(insight.trend),
                '--card-color': insight.color,
                animationDelay: `${index * 0.2}s`
              }}
            >
              <div className="card-header">
                <div className="insight-icon" style={{ backgroundColor: insight.color }}>
                  {insight.icon}
                </div>
                <div className="trend-badge" style={{ backgroundColor: getTrendColor(insight.trend) }}>
                  {insight.trend.toUpperCase()}
                </div>
              </div>

              <div className="metric-section">
                <div className="metric-value">
                  <span className="value-number">
                    {animatedValues[`metric-${index}`] !== undefined ? animatedValues[`metric-${index}`] : 0}
                  </span>
                  <span className="value-suffix">{insight.suffix}</span>
                </div>
                <div className="metric-label">{insight.label}</div>
              </div>

              <p className="metric-description">{insight.description}</p>
              <div className="metric-details">{insight.details}</div>

              <div className="metric-chart">
                <div className="chart-bar">
                  <div
                    className="chart-fill"
                    style={{
                      width: `${animatedValues[`metric-${index}`] || 0}%`,
                      backgroundColor: insight.color
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="improvement-section">
          <div className="section-header">
            <h3>Iterative Improvement Process</h3>
            <p>Follow our proven 3-step methodology to transform your marketing strategy</p>
          </div>

          <div className="improvement-steps">
            {improvementSteps.map((step, index) => (
              <div
                key={index}
                className={`step ${activeStep === index ? 'active' : ''}`}
                onClick={() => setActiveStep(activeStep === index ? -1 : index)}
              >
                <div className="step-header">
                  <div className="step-number" style={{ backgroundColor: step.color }}>
                    <span className="number">{step.number}</span>
                    <span className="icon">{step.icon}</span>
                  </div>
                  <div className="step-connector">
                    {index < improvementSteps.length - 1 && <div className="connector-line"></div>}
                  </div>
                </div>

                <div className="step-content">
                  <h4>{step.title}</h4>
                  <p className="step-description">{step.description}</p>

                  <div className={`step-details ${activeStep === index ? 'expanded' : ''}`}>
                    <ul className="details-list">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="detail-item">
                          <span className="detail-check">✓</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="insights-summary">
          <div className="summary-card">
            <div className="summary-icon">📈</div>
            <h3>Success Metrics</h3>
            <p>
              Startups implementing data-driven marketing strategies see significant improvements
              across key performance indicators.
            </p>
            <div className="metrics-grid">
              <div className="metric-item">
                <div className="metric-value">2.5x</div>
                <div className="metric-label">Revenue Growth</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">40%</div>
                <div className="metric-label">Cost Reduction</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">3x</div>
                <div className="metric-label">Customer Acquisition</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">65%</div>
                <div className="metric-label">Conversion Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DataInsights

