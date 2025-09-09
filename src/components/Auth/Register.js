import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EyeIcon, EyeSlashIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import AuthLayout from './AuthLayout';
import PasswordSuggestions from './PasswordSuggestions';

const Register = ({ onRegister, setCurrentView }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showPasswordSuggestions, setShowPasswordSuggestions] = useState(false);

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
    return '#9CA3AF';
  };

  const getStrengthLabel = (strength) => {
    if (strength >= 80) return 'Very Strong';
    if (strength >= 60) return 'Strong';
    if (strength >= 40) return 'Medium';
    return 'Weak';
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePasswordChange = (password) => {
    setFormData({ ...formData, password });
    setPasswordStrength(calculatePasswordStrength(password));
    
    if (errors.password) {
      setErrors({ ...errors, password: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    await onRegister(
      formData.email, 
      formData.password, 
      formData.confirmPassword, 
      formData.firstName, 
      formData.lastName
    );
    setIsLoading(false);
  };

  const handleSelectSuggestedPassword = (password) => {
    setFormData({ 
      ...formData, 
      password, 
      confirmPassword: password 
    });
    setPasswordStrength(calculatePasswordStrength(password));
    setShowPasswordSuggestions(false);
  };

  const handleSocialRegister = (provider) => {
    console.log(`Registering with ${provider}`);
    alert(`This would redirect to ${provider} OAuth. Implementation needed.`);
  };

  const formItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Join thousands of professionals building their career stories"
    >
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="auth-form-grid">
          <motion.div
            variants={formItemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="auth-form-group"
          >
            <label htmlFor="firstName" className="auth-label">
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={(e) => {
                setFormData({ ...formData, firstName: e.target.value });
                if (errors.firstName) setErrors({ ...errors, firstName: '' });
              }}
              placeholder="John"
              className={`auth-input ${errors.firstName ? 'auth-input-error' : ''}`}
              required
            />
            {errors.firstName && <span className="auth-error">{errors.firstName}</span>}
          </motion.div>

          <motion.div
            variants={formItemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="auth-form-group"
          >
            <label htmlFor="lastName" className="auth-label">
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={(e) => {
                setFormData({ ...formData, lastName: e.target.value });
                if (errors.lastName) setErrors({ ...errors, lastName: '' });
              }}
              placeholder="Doe"
              className={`auth-input ${errors.lastName ? 'auth-input-error' : ''}`}
              required
            />
            {errors.lastName && <span className="auth-error">{errors.lastName}</span>}
          </motion.div>
        </div>

        <motion.div
          variants={formItemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
          className="auth-form-group"
        >
          <label htmlFor="email" className="auth-label">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: '' });
            }}
            placeholder="john.doe@example.com"
            className={`auth-input ${errors.email ? 'auth-input-error' : ''}`}
            required
          />
          {errors.email && <span className="auth-error">{errors.email}</span>}
        </motion.div>

        <motion.div
          variants={formItemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
          className="auth-form-group"
        >
          <div className="auth-password-header">
            <label htmlFor="password" className="auth-label">
              Password
            </label>
            <motion.button
              type="button"
              onClick={() => setShowPasswordSuggestions(!showPasswordSuggestions)}
              className="auth-suggest-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {showPasswordSuggestions ? 'Hide suggestions' : 'Show suggestions'}
            </motion.button>
          </div>
          
          <div className="auth-password-container">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={(e) => handlePasswordChange(e.target.value)}
              placeholder="Create a strong password"
              className={`auth-input ${errors.password ? 'auth-input-error' : ''}`}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="auth-eye-button"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeSlashIcon className="auth-eye-icon" />
              ) : (
                <EyeIcon className="auth-eye-icon" />
              )}
            </button>
          </div>
          
          {formData.password && (
            <div className="auth-password-strength">
              <div className="auth-password-strength-bar">
                <motion.div 
                  className="auth-password-strength-progress"
                  initial={{ width: 0 }}
                  animate={{ width: `${passwordStrength}%` }}
                  transition={{ duration: 0.5 }}
                  style={{ backgroundColor: getStrengthColor(passwordStrength) }}
                />
              </div>
              <div className="auth-password-strength-labels">
                <span>Password Strength:</span>
                <span style={{ color: getStrengthColor(passwordStrength) }}>
                  {getStrengthLabel(passwordStrength)}
                </span>
              </div>
            </div>
          )}
          
          {errors.password && <span className="auth-error">{errors.password}</span>}
          
          {showPasswordSuggestions && (
            <PasswordSuggestions onSelectPassword={handleSelectSuggestedPassword} />
          )}
        </motion.div>

        <motion.div
          variants={formItemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
          className="auth-form-group"
        >
          <label htmlFor="confirmPassword" className="auth-label">
            Confirm Password
          </label>
          <div className="auth-password-container">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={(e) => {
                setFormData({ ...formData, confirmPassword: e.target.value });
                if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: '' });
              }}
              placeholder="Confirm your password"
              className={`auth-input ${errors.confirmPassword ? 'auth-input-error' : ''}`}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="auth-eye-button"
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
            >
              {showConfirmPassword ? (
                <EyeSlashIcon className="auth-eye-icon" />
              ) : (
                <EyeIcon className="auth-eye-icon" />
              )}
            </button>
          </div>
          {errors.confirmPassword && <span className="auth-error">{errors.confirmPassword}</span>}
          
          {formData.password && formData.confirmPassword && (
            <div className="auth-password-match">
              {formData.password === formData.confirmPassword ? (
                <div className="auth-password-match-success">
                  <CheckCircleIcon className="auth-check-icon" />
                  <span>Passwords match</span>
                </div>
              ) : (
                <div className="auth-password-match-error">
                  <span>Passwords do not match</span>
                </div>
              )}
            </div>
          )}
        </motion.div>

        <motion.div
          variants={formItemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.7 }}
          className="auth-form-group"
        >
          <motion.button
            type="submit"
            disabled={isLoading}
            className="auth-button"
            whileHover={{ scale: isLoading ? 1 : 1.02 }}
            whileTap={{ scale: isLoading ? 1 : 0.98 }}
          >
            {isLoading ? (
              <div className="auth-loading-container">
                <div className="auth-spinner"></div>
                Creating account...
              </div>
            ) : (
              'Create Account'
            )}
          </motion.button>
        </motion.div>
      </form>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="auth-switch-container"
      >
        <p className="auth-switch-text">
          Already have an account?{' '}
          <button
            onClick={() => setCurrentView('login')}
            className="auth-switch-button"
          >
            Sign in here
          </button>
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="auth-social-container"
      >
        <div className="auth-divider">
          <div className="auth-divider-line"></div>
          <span className="auth-divider-text">Or continue with</span>
          <div className="auth-divider-line"></div>
        </div>
        <div className="auth-social-buttons">
          <motion.button
            type="button"
            className="auth-social-button auth-social-google"
            onClick={() => handleSocialRegister('google')}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="auth-social-icon" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </motion.button>
          <motion.button
            type="button"
            className="auth-social-button auth-social-github"
            onClick={() => handleSocialRegister('github')}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="auth-social-icon" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </motion.button>
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default Register;