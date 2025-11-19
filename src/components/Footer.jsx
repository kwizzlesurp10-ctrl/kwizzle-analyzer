import React, { useState } from 'react'
import './Footer.css'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const socialLinks = [
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/marketinganalyzer' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/company/marketing-analyzer' },
    { name: 'GitHub', icon: '💻', url: 'https://github.com/marketing-analyzer' },
    { name: 'YouTube', icon: '📺', url: 'https://youtube.com/@marketinganalyzer' }
  ]

  const quickLinks = [
    { name: 'Perspectives', id: 'perspectives' },
    { name: 'Pain Points', id: 'pain-points' },
    { name: 'Data Insights', id: 'insights' },
    { name: 'Pricing', id: 'pricing' }
  ]

  const resources = [
    { name: 'Blog', url: '/blog' },
    { name: 'Case Studies', url: '/case-studies' },
    { name: 'Whitepapers', url: '/whitepapers' },
    { name: 'Webinars', url: '/webinars' },
    { name: 'API Docs', url: '/api-docs' }
  ]

  const support = [
    { name: 'Help Center', url: '/help' },
    { name: 'Contact Us', url: '/contact' },
    { name: 'Status Page', url: '/status' },
    { name: 'Privacy Policy', url: '/privacy' },
    { name: 'Terms of Service', url: '/terms' }
  ]

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            {/* Company Info */}
            <div className="footer-section company-info">
              <div className="company-header">
                <h4 className="company-name">🚀 Startup Marketing Strategy Analyzer</h4>
                <p className="company-description">
                  Transform your startup's marketing strategy with AI-powered analytics,
                  multi-perspective insights, and data-driven recommendations.
                </p>
              </div>

              {/* Newsletter Signup */}
              <div className="newsletter-section">
                <h5>Stay Updated</h5>
                <p>Get the latest marketing insights and product updates.</p>
                {!isSubscribed ? (
                  <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                    <div className="newsletter-input-group">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="newsletter-input"
                      />
                      <button type="submit" className="newsletter-button">
                        Subscribe
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="newsletter-success">
                    <span className="success-icon">✓</span>
                    <span>Thanks for subscribing!</span>
                  </div>
                )}
              </div>

              {/* Social Links */}
              <div className="social-section">
                <h5>Follow Us</h5>
                <div className="social-links">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      title={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="footer-link-button"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="footer-section">
              <h4>Resources</h4>
              <ul className="footer-links">
                {resources.map((resource) => (
                  <li key={resource.name}>
                    <a href={resource.url} className="footer-link">
                      {resource.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div className="footer-section">
              <h4>Support</h4>
              <ul className="footer-links">
                {support.map((item) => (
                  <li key={item.name}>
                    <a href={item.url} className="footer-link">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-section contact-info">
              <h4>Contact Us</h4>
              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <span>support@marketinganalyzer.com</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span>San Francisco, CA</span>
                </div>
              </div>

              <div className="office-hours">
                <h5>Office Hours</h5>
                <p>Mon - Fri: 9:00 AM - 6:00 PM PST</p>
                <p>Response time: &lt; 2 hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; 2024 Startup Marketing Strategy Analyzer. All rights reserved.</p>
            </div>

            <div className="footer-badges">
              <span className="badge">🔒 SOC 2 Compliant</span>
              <span className="badge">🛡️ GDPR Ready</span>
              <span className="badge">⚡ 99.9% Uptime</span>
            </div>

            <div className="footer-actions">
              <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                ↑ Back to Top
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Success Toast */}
      {isSubscribed && (
        <div className="newsletter-toast">
          <div className="toast-content">
            <span className="toast-icon">🎉</span>
            <span>Welcome to our newsletter! Check your email for confirmation.</span>
          </div>
        </div>
      )}
    </footer>
  )
}

export default Footer

