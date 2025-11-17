import React from 'react'
import './PainPoints.css'

const PainPoints = () => {
  const painPoints = [
    {
      title: 'Budget Constraints',
      stat: '56.9%',
      description: 'of startups facing limited marketing teams struggle with resource allocation and campaign optimization.',
      solution: 'Prioritize cost-effective social media tactics that maximize reach with minimal investment.'
    },
    {
      title: 'Poor Customer Acquisition',
      stat: '29%',
      description: 'of failures due to marketing issues stem from ineffective customer acquisition strategies.',
      solution: 'Focus on data-driven targeting and conversion optimization to improve acquisition efficiency.'
    },
    {
      title: 'Low Visibility',
      stat: '36%',
      description: 'of startups lack websites, leading to low visibility and missed opportunities.',
      solution: 'Establish a strong online presence through professional websites and SEO optimization.'
    }
  ]

  return (
    <section className="pain-points">
      <div className="container">
        <h2 className="section-title">Key Customer Pain Points</h2>
        <div className="pain-points-grid">
          {painPoints.map((point, index) => (
            <div key={index} className="pain-point-card">
              <div className="stat-badge">{point.stat}</div>
              <h3>{point.title}</h3>
              <p className="description">{point.description}</p>
              <div className="solution">
                <strong>Solution:</strong> {point.solution}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PainPoints

