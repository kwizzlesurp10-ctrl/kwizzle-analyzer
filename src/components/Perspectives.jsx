import React from 'react'
import './Perspectives.css'

const Perspectives = () => {
  return (
    <section className="perspectives">
      <div className="container">
        <h2 className="section-title">Multiple Perspectives Analysis</h2>
        <div className="perspectives-grid">
          <div className="perspective-card">
            <div className="perspective-icon">👤</div>
            <h3>Customer View</h3>
            <p>
              From a customer facing high costs, understand pricing strategies 
              and value propositions that drive conversion and retention.
            </p>
          </div>
          
          <div className="perspective-card">
            <div className="perspective-icon">🔍</div>
            <h3>Competitor Analysis</h3>
            <p>
              A competitor exploring weaknesses reveals market gaps and 
              opportunities for strategic positioning and differentiation.
            </p>
          </div>
          
          <div className="perspective-card">
            <div className="perspective-icon">💰</div>
            <h3>Investor Perspective</h3>
            <p>
              An investor worried about ROI evaluates marketing efficiency, 
              customer acquisition costs, and long-term growth potential.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Perspectives

