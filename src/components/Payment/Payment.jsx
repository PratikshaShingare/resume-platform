// Payment.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, CheckIcon, LockClosedIcon } from '@heroicons/react/24/outline';

const Payment = ({ setCurrentView, user }) => {
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
    country: '',
    zipCode: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      alert('Payment successful! Your Pro plan has been activated.');
      setCurrentView('dashboard');
    }, 2000);
  };

  return (
    <div className="payment-page">
      <div className="payment-container">
        <button 
          className="payment-back-button"
          onClick={() => setCurrentView('pricing')}
        >
          <ArrowLeftIcon className="payment-back-icon" />
          Back to Pricing
        </button>

        <div className="payment-content">
          <motion.div 
            className="payment-summary"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="payment-summary-title">Pro Plan Upgrade</h2>
            <div className="payment-plan">
              <div className="payment-plan-header">
                <h3>Pro Plan</h3>
                <div className="payment-plan-price">$9/month</div>
              </div>
              <ul className="payment-plan-features">
                <li><CheckIcon className="payment-feature-icon" /> All Templates (10+)</li>
                <li><CheckIcon className="payment-feature-icon" /> Multiple Export Formats</li>
                <li><CheckIcon className="payment-feature-icon" /> Unlimited Storage</li>
                <li><CheckIcon className="payment-feature-icon" /> Priority Support</li>
                <li><CheckIcon className="payment-feature-icon" /> Custom Branding</li>
                <li><CheckIcon className="payment-feature-icon" /> AI-Powered Suggestions</li>
              </ul>
            </div>
            <div className="payment-total">
              <div className="payment-total-label">Total today:</div>
              <div className="payment-total-amount">$9.00</div>
            </div>
          </motion.div>

          <motion.div 
            className="payment-form-container"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="payment-form-header">
              <LockClosedIcon className="payment-lock-icon" />
              <span>Secure payment</span>
            </div>

            <form onSubmit={handleSubmit} className="payment-form">
              <div className="payment-form-group">
                <label htmlFor="cardNumber" className="payment-label">
                  Card number
                </label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  required
                  className="payment-input"
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                />
              </div>

              <div className="payment-form-grid">
                <div className="payment-form-group">
                  <label htmlFor="expiryDate" className="payment-label">
                    Expiry date
                  </label>
                  <input
                    type="text"
                    id="expiryDate"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    required
                    className="payment-input"
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                </div>

                <div className="payment-form-group">
                  <label htmlFor="cvv" className="payment-label">
                    CVV
                  </label>
                  <input
                    type="text"
                    id="cvv"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleChange}
                    required
                    className="payment-input"
                    placeholder="123"
                    maxLength="3"
                  />
                </div>
              </div>

              <div className="payment-form-group">
                <label htmlFor="nameOnCard" className="payment-label">
                  Name on card
                </label>
                <input
                  type="text"
                  id="nameOnCard"
                  name="nameOnCard"
                  value={formData.nameOnCard}
                  onChange={handleChange}
                  required
                  className="payment-input"
                  placeholder="John Doe"
                />
              </div>

              <div className="payment-form-grid">
                <div className="payment-form-group">
                  <label htmlFor="country" className="payment-label">
                    Country
                  </label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="payment-input"
                  >
                    <option value="">Select country</option>
                    <option value="us">United States</option>
                    <option value="ca">Canada</option>
                    <option value="uk">United Kingdom</option>
                    <option value="au">Australia</option>
                    <option value="de">Germany</option>
                  </select>
                </div>

                <div className="payment-form-group">
                  <label htmlFor="zipCode" className="payment-label">
                    ZIP/Postal code
                  </label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                    className="payment-input"
                    placeholder="12345"
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                className="payment-button"
                disabled={isProcessing}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isProcessing ? (
                  <div className="payment-button-loading">
                    <div className="payment-spinner"></div>
                    Processing...
                  </div>
                ) : (
                  <>
                    <LockClosedIcon className="payment-button-icon" />
                    Pay $9.00
                  </>
                )}
              </motion.button>
            </form>

            <div className="payment-security">
              <p className="payment-security-text">
                🔒 Your payment is secure and encrypted. We do not store your card details.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Payment;