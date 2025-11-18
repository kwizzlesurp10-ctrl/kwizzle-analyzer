import React, { useState, useEffect } from 'react'
import './Pricing.css'

const Pricing = ({ selectedTier, setSelectedTier }) => {
  const [billingPeriod, setBillingPeriod] = useState('monthly')
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCard, setHoveredCard] = useState(null)

  const tiers = [
    {
      id: 'basic',
      name: 'Basic',
      monthlyPrice: 29,
      yearlyPrice: 290,
      period: '/month',
      tagline: 'Perfect for startups',
      features: [
        { name: 'Basic marketing analysis', included: true },
        { name: '3 perspectives view', included: true },
        { name: 'Pain point identification', included: true },
        { name: 'Email support', included: true },
        { name: 'Advanced analytics', included: false },
        { name: 'Custom reports', included: false },
        { name: 'API access', included: false },
        { name: '24/7 support', included: false }
      ],
      popular: false,
      color: '#667eea',
      buttonText: 'Get Started'
    },
    {
      id: 'professional',
      name: 'Professional',
      monthlyPrice: 99,
      yearlyPrice: 990,
      period: '/month',
      tagline: 'Most popular choice',
      features: [
        { name: 'Basic marketing analysis', included: true },
        { name: '3 perspectives view', included: true },
        { name: 'Pain point identification', included: true },
        { name: 'Email support', included: true },
        { name: 'Advanced analytics', included: true },
        { name: 'Custom reports', included: true },
        { name: 'Priority support', included: true },
        { name: 'Iterative improvement tracking', included: true }
      ],
      popular: true,
      color: '#764ba2',
      buttonText: 'Start Free Trial'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthlyPrice: 'Custom',
      yearlyPrice: 'Custom',
      period: '',
      tagline: 'For growing businesses',
      features: [
        { name: 'Everything in Professional', included: true },
        { name: 'Dedicated account manager', included: true },
        { name: 'API access', included: true },
        { name: 'Custom integrations', included: true },
        { name: 'White-label options', included: true },
        { name: '24/7 support', included: true },
        { name: 'Advanced security', included: true },
        { name: 'Custom training', included: true }
      ],
      popular: false,
      color: '#f093fb',
      buttonText: 'Contact Sales'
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

    const section = document.querySelector('.pricing')
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  const getCurrentPrice = (tier) => {
    if (tier.monthlyPrice === 'Custom') return 'Custom'
    return billingPeriod === 'yearly'
      ? `$${tier.yearlyPrice}`
      : `$${tier.monthlyPrice}`
  }

  const getSavings = (tier) => {
    if (tier.monthlyPrice === 'Custom') return null
    const monthlyTotal = tier.monthlyPrice * 12
    const savings = monthlyTotal - tier.yearlyPrice
    return savings
  }

  return (
    <section className={`pricing ${isVisible ? 'visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Choose Your Plan</h2>
          <p className="pricing-subtitle">Unlock powerful marketing strategy insights tailored to your business needs</p>

          <div className="billing-toggle">
            <span className={`billing-option ${billingPeriod === 'monthly' ? 'active' : ''}`}
                  onClick={() => setBillingPeriod('monthly')}>
              Monthly
            </span>
            <div className="toggle-switch" onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}>
              <div className={`toggle-slider ${billingPeriod === 'yearly' ? 'yearly' : ''}`}></div>
            </div>
            <span className={`billing-option ${billingPeriod === 'yearly' ? 'active' : ''}`}
                  onClick={() => setBillingPeriod('yearly')}>
              Yearly
              <span className="savings-badge">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="pricing-grid">
          {tiers.map((tier, index) => (
            <div
              key={tier.id}
              className={`pricing-card ${tier.popular ? 'popular' : ''} ${hoveredCard === tier.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredCard(tier.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setSelectedTier(tier.name)}
              style={{
                '--card-color': tier.color,
                animationDelay: `${index * 0.2}s`
              }}
            >
              {tier.popular && (
                <div className="popular-badge">
                  <span className="star">⭐</span>
                  Most Popular
                </div>
              )}

              <div className="card-header">
                <h3 className="tier-name">{tier.name}</h3>
                <p className="tier-tagline">{tier.tagline}</p>
              </div>

              <div className="price-section">
                <div className="price">
                  <span className="price-amount">{getCurrentPrice(tier)}</span>
                  {tier.monthlyPrice !== 'Custom' && (
                    <span className="price-period">{tier.period}</span>
                  )}
                </div>
                {billingPeriod === 'yearly' && tier.monthlyPrice !== 'Custom' && (
                  <div className="yearly-savings">
                    Save ${getSavings(tier)} annually
                  </div>
                )}
              </div>

              <div className="features-section">
                <ul className="features-list">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className={`feature-item ${feature.included ? 'included' : 'excluded'}`}>
                      <span className={`feature-check ${feature.included ? 'checkmark' : 'cross'}`}>
                        {feature.included ? '✓' : '✗'}
                      </span>
                      <span className="feature-text">{feature.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-actions">
                <button
                  className={`select-button ${selectedTier === tier.name ? 'selected' : ''}`}
                  style={{ backgroundColor: tier.color }}
                >
                  {selectedTier === tier.name ? (
                    <>
                      <span className="check-icon">✓</span>
                      Selected
                    </>
                  ) : (
                    tier.buttonText
                  )}
                </button>
              </div>

              <div className="card-glow" style={{ backgroundColor: tier.color }}></div>
            </div>
          ))}
        </div>

        <div className="pricing-guarantee">
          <div className="guarantee-card">
            <div className="guarantee-icon">🛡️</div>
            <h3>30-Day Money-Back Guarantee</h3>
            <p>Not satisfied with your results? Get a full refund within 30 days, no questions asked.</p>
            <div className="guarantee-features">
              <div className="guarantee-feature">
                <span className="guarantee-check">✓</span>
                <span>Full refund available</span>
              </div>
              <div className="guarantee-feature">
                <span className="guarantee-check">✓</span>
                <span>No setup fees</span>
              </div>
              <div className="guarantee-feature">
                <span className="guarantee-check">✓</span>
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pricing-faq">
          <h3>Frequently Asked Questions</h3>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>Can I change my plan later?</h4>
              <p>Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
            </div>
            <div className="faq-item">
              <h4>Do you offer enterprise discounts?</h4>
              <p>Yes, we offer custom pricing for large teams and enterprises. Contact our sales team for details.</p>
            </div>
            <div className="faq-item">
              <h4>Is there a free trial?</h4>
              <p>We offer a 14-day free trial for all plans. No credit card required to get started.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing

