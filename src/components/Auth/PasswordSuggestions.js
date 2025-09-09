import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardDocumentIcon, CheckIcon } from '@heroicons/react/24/outline';

const PasswordSuggestions = ({ onSelectPassword, showStrengthMeter = true }) => {
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(true);
  
  const suggestions = [
    { password: 'Secure@123!Pass', strength: 'strong' },
    { password: 'MyResume@2024!', strength: 'strong' },
    { password: 'CareerBuilder#1', strength: 'strong' },
    { password: 'Professional@123', strength: 'strong' }
  ];

  const handleCopyPassword = (password, index) => {
    navigator.clipboard.writeText(password);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleSelectPassword = (password) => {
    onSelectPassword(password);
  };

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    
    if (password.length >= 8) strength += 20;
    if (password.length >= 12) strength += 20;
    
    if (/[A-Z]/.test(password)) strength += 20;
    if (/[a-z]/.test(password)) strength += 20;
    if (/[0-9]/.test(password)) strength += 20;
    if (/[^A-Za-z0-9]/.test(password)) strength += 20;
    
    return Math.min(strength, 100);
  };

  const getStrengthColor = (strength) => {
    if (strength >= 80) return '#10B981'; 
    if (strength >= 60) return '#F59E0B';
    if (strength >= 40) return '#EF4444';
    return '#6B7280';
  };

  const getStrengthLabel = (strength) => {
    if (strength >= 80) return 'Very Strong';
    if (strength >= 60) return 'Strong';
    if (strength >= 40) return 'Medium';
    return 'Weak';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 10, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24
      }
    }
  };

  return (
    <motion.div 
      className="password-suggestions"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="password-suggestions-header">
        <div className="password-suggestions-title-container">
          <div className="password-suggestions-title">
            <span className="password-suggestions-icon">🔒</span>
            Password Suggestions
          </div>
          <span className="password-suggestions-count">
            {suggestions.length} secure options
          </span>
        </div>
        <button
          className="password-suggestions-toggle"
          onClick={() => setShowSuggestions(!showSuggestions)}
          aria-label={showSuggestions ? "Hide suggestions" : "Show suggestions"}
        >
          <span className="password-suggestions-toggle-icon">
            {showSuggestions ? '▲' : '▼'}
          </span>
        </button>
      </div>

      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            className="password-suggestions-content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="password-suggestions-list">
              {suggestions.map((suggestion, index) => {
                const strength = calculatePasswordStrength(suggestion.password);
                const strengthColor = getStrengthColor(strength);
                const strengthLabel = getStrengthLabel(strength);
                
                return (
                  <motion.div
                    key={index}
                    className={`password-suggestion ${suggestion.strength}`}
                    variants={itemVariants}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="password-suggestion-content">
                      <div 
                        className="password-text" 
                        onClick={() => handleSelectPassword(suggestion.password)}
                        role="button"
                        tabIndex={0}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            handleSelectPassword(suggestion.password);
                          }
                        }}
                      >
                        {suggestion.password}
                      </div>
                      
                      <button
                        className={`password-copy-button ${copiedIndex === index ? 'password-copy-success' : ''}`}
                        onClick={() => handleCopyPassword(suggestion.password, index)}
                        aria-label="Copy password"
                      >
                        <AnimatePresence mode="wait">
                          {copiedIndex === index ? (
                            <motion.div
                              key="check"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                            >
                              <CheckIcon className="password-copy-icon" />
                            </motion.div>
                          ) : (
                            <motion.div
                              key="clipboard"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                            >
                              <ClipboardDocumentIcon className="password-copy-icon" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    </div>
                    
                    {showStrengthMeter && (
                      <div className="password-strength-meter">
                        <div className="password-strength-labels">
                          <span className="password-strength-label">Strength:</span>
                          <span 
                            className="password-strength-value"
                            style={{ color: strengthColor }}
                          >
                            {strengthLabel}
                          </span>
                        </div>
                        <div className="password-strength-bar">
                          <motion.div 
                            className="password-strength-progress"
                            initial={{ width: 0 }}
                            animate={{ width: `${strength}%` }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{ backgroundColor: strengthColor }}
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="password-tips">
              <h4 className="password-tips-title">
                <span className="password-tips-icon">💡</span>
                Password Tips
              </h4>
              <ul className="password-tips-list">
                <li>Use at least 12 characters</li>
                <li>Include uppercase and lowercase letters</li>
                <li>Add numbers and special characters</li>
                <li>Avoid common words or personal information</li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PasswordSuggestions;