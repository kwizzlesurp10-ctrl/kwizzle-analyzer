import React from 'react'
import './Pricing.css'

const Pricing = ({ selectedTier, setSelectedTier }) => {
  const tiers = [
    {
      name: 'Basic',
      price: '$29',
      period: '/month',
      features: [
        'Basic marketing analysis',
        '3 perspectives view',
        'Pain point identification',
        'Email support'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '$99',
      period: '/month',
      features: [
        'Advanced analytics',
        'All perspectives + competitor data',
        'Data-driven insights',
        'Priority support',
        'Custom reports',
        'Iterative improvement tracking'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      features: [
        'Everything in Professional',
        'Dedicated account manager',
        'API access',
        'Custom integrations',
        'White-label options',
        '24/7 support'
      ],
      popular: false
    }
  ]

  return (
    <section className="pricing">
      <div className="container">
        <h2 className="section-title">Choose Your Plan</h2>
        <p className="pricing-subtitle">Unlock powerful marketing strategy insights</p>
        <div className="pricing-grid">
          {tiers.map((tier, index) => (
            <div 
              key={index} 
              className={`pricing-card ${tier.popular ? 'popular' : ''}`}
              onClick={() => setSelectedTier(tier.name)}
            >
              {tier.popular && <div className="popular-badge">Most Popular</div>}
              <h3 className="tier-name">{tier.name}</h3>
              <div className="price">
                <span className="price-amount">{tier.price}</span>
                <span className="price-period">{tier.period}</span>
              </div>
              <ul className="features-list">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="feature-item">
                    <span className="checkmark">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="select-button">
                {selectedTier === tier.name ? 'Selected' : 'Select Plan'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing

