import React from 'react'
import './DataInsights.css'

const DataInsights = () => {
  const insights = [
    {
      metric: '56%',
      label: 'Failure Rate',
      description: 'from marketing issues highlights the critical need for strategic planning and execution.',
      trend: 'critical'
    },
    {
      metric: '36%',
      label: 'No Website',
      description: 'of startups lack websites, leading to low visibility and missed opportunities.',
      trend: 'warning'
    },
    {
      metric: '56.9%',
      label: 'Limited Teams',
      description: 'of startups face budget constraints with limited marketing teams.',
      trend: 'info'
    }
  ]

  return (
    <section className="data-insights">
      <div className="container">
        <h2 className="section-title">Data-Driven Insights</h2>
        <div className="insights-grid">
          {insights.map((insight, index) => (
            <div key={index} className={`insight-card ${insight.trend}`}>
              <div className="metric-value">{insight.metric}</div>
              <div className="metric-label">{insight.label}</div>
              <p className="metric-description">{insight.description}</p>
            </div>
          ))}
        </div>
        <div className="improvement-section">
          <h3>Iterative Improvement Process</h3>
          <div className="improvement-steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Initial Analysis</h4>
                <p>Critique your initial analysis using data like '56% failure rate from marketing issues'</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Identify Weaknesses</h4>
                <p>Improve in two iterations based on potential weaknesses in pain point targeting</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Optimize Strategy</h4>
                <p>Refine your approach with data-driven insights and continuous monitoring</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DataInsights

