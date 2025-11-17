import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Startup Marketing Strategy Analyzer</h4>
            <p>Analyze your marketing strategy with hybrid analytics and data-driven insights.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#perspectives">Perspectives</a></li>
              <li><a href="#pain-points">Pain Points</a></li>
              <li><a href="#insights">Insights</a></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>support@marketinganalyzer.com</p>
            <p>+1 (555) 123-4567</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Startup Marketing Strategy Analyzer. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

