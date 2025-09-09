import React from 'react';
import { motion } from 'framer-motion';
import { CheckIcon, XMarkIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const Pricing = ({ setCurrentView, user }) => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started with your resume',
      features: [
        '1 Resume Template',
        'Basic Export (PDF)',
        'Limited Storage (3 Resumes)',
        'Standard Support'
      ],
      limitations: [
        'No Custom Templates',
        'No Advanced Formatting',
        'Watermark on Exports'
      ],
      buttonText: user ? 'Current Plan' : 'Get Started',
      buttonVariant: 'secondary',
      popular: false
    },
    {
      name: 'Pro',
      price: '$9',
      period: 'per month',
      description: 'Everything you need for professional resumes',
      features: [
        'All Templates (10+)',
        'Multiple Export Formats',
        'Unlimited Storage',
        'Priority Support',
        'Custom Branding',
        'AI-Powered Suggestions'
      ],
      limitations: [],
      buttonText: 'Upgrade to Pro',
      buttonVariant: 'primary',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For teams and organizations',
      features: [
        'Everything in Pro',
        'Team Management',
        'Custom Template Development',
        'Dedicated Account Manager',
        'SSO & API Access',
        'Custom Branding'
      ],
      limitations: [],
      buttonText: 'Contact Sales',
      buttonVariant: 'secondary',
      popular: false
    }
  ];

  const handlePlanSelect = (planName) => {
    if (planName === 'Pro') {
      setCurrentView('register');
    }
  };

  return (
    <div className="pricing-page">
      <div className="pricing-header">
        <button 
          className="pricing-back-button"
          onClick={() => setCurrentView(user ? 'dashboard' : 'home')}
        >
          <ArrowLeftIcon className="pricing-back-icon" />
          Back to {user ? 'Dashboard' : 'Home'}
        </button>
        
        <div className="pricing-title-section">
          <h1 className="pricing-title">Simple, Transparent Pricing</h1>
          <p className="pricing-subtitle">
            Choose the plan that works best for your career journey
          </p>
        </div>
      </div>

      <div className="pricing-grid">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            className={`pricing-card ${plan.popular ? 'pricing-card-popular' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {plan.popular && (
              <div className="pricing-badge">Most Popular</div>
            )}
            
            <div className="pricing-card-header">
              <h3 className="pricing-plan-name">{plan.name}</h3>
              <div className="pricing-price">
                <span className="pricing-amount">{plan.price}</span>
                {plan.period && (
                  <span className="pricing-period">/{plan.period}</span>
                )}
              </div>
              <p className="pricing-description">{plan.description}</p>
            </div>

            <div className="pricing-features">
              <h4 className="pricing-features-title">What's included:</h4>
              <ul className="pricing-features-list">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="pricing-feature">
                    <CheckIcon className="pricing-feature-icon" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              {plan.limitations.length > 0 && (
                <>
                  <h4 className="pricing-limitations-title">Limitations:</h4>
                  <ul className="pricing-limitations-list">
                    {plan.limitations.map((limitation, limitationIndex) => (
                      <li key={limitationIndex} className="pricing-limitation">
                        <XMarkIcon className="pricing-limitation-icon" />
                        {limitation}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <button
              className={`pricing-button pricing-button-${plan.buttonVariant}`}
              onClick={() => handlePlanSelect(plan.name)}
              disabled={plan.name === 'Free' && user}
            >
              {plan.buttonText}
            </button>
          </motion.div>
        ))}
      </div>

      <div className="pricing-footer">
        <p className="pricing-footer-text">
          💡 All plans include a 14-day money-back guarantee. No credit card required to start.
        </p>
      </div>
    </div>
  );
};

export default Pricing;