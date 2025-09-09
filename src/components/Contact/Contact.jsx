// Contact.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';

const Contact = ({ setCurrentView, user }) => {
  const [formData, setFormData] = useState({
    name: user ? `${user.firstName} ${user.lastName}` : '',
    email: user ? user.email : '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Your message has been sent! We will get back to you soon.');
      setCurrentView(user ? 'dashboard' : 'home');
    }, 1500);
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <button 
          className="contact-back-button"
          onClick={() => setCurrentView(user ? 'dashboard' : 'home')}
        >
          <ArrowLeftIcon className="contact-back-icon" />
          Back to {user ? 'Dashboard' : 'Home'}
        </button>

        <motion.div 
          className="contact-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="contact-header">
            <h1 className="contact-title">Contact Us</h1>
            <p className="contact-subtitle">
              Have questions or need support? Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form-grid">
              <div className="contact-form-group">
                <label htmlFor="name" className="contact-label">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="contact-input"
                  placeholder="John Doe"
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="email" className="contact-label">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="contact-input"
                  placeholder="john.doe@example.com"
                />
              </div>
            </div>

            <div className="contact-form-group">
              <label htmlFor="subject" className="contact-label">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="contact-input"
                placeholder="What is this regarding?"
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="message" className="contact-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="contact-textarea"
                placeholder="Please describe your inquiry in detail..."
              />
            </div>

            <motion.button
              type="submit"
              className="contact-button"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? (
                <div className="contact-button-loading">
                  <div className="contact-spinner"></div>
                  Sending...
                </div>
              ) : (
                <>
                  <PaperAirplaneIcon className="contact-button-icon" />
                  Send Message
                </>
              )}
            </motion.button>
          </form>

          <div className="contact-info">
            <h3 className="contact-info-title">Other Ways to Reach Us</h3>
            <div className="contact-info-grid">
              <div className="contact-info-item">
                <div className="contact-info-icon">📧</div>
                <div className="contact-info-content">
                  <h4>Email</h4>
                  <p>support@resumebuilderpro.com</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">📞</div>
                <div className="contact-info-content">
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">🕒</div>
                <div className="contact-info-content">
                  <h4>Response Time</h4>
                  <p>Within 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;