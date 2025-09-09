import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import AuthLayout from './AuthLayout';

const Login = ({ onLogin, setCurrentView }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [rememberMe, setRememberMe] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    await onLogin(email, password, rememberMe);
    setIsLoading(false);
  };

  const handleSocialLogin = (provider) => {
    console.log(`Logging in with ${provider}`);
  };

  const handleForgotPassword = () => {
    window.location.href = '/contact';
  };

  const formItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to your account to continue building your career story"
    >
      <form onSubmit={handleSubmit} className="auth-form">
        <motion.div
          variants={formItemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="auth-form-group"
        >
          <label htmlFor="email" className="auth-label">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors({...errors, email: ''});
            }}
            placeholder="Enter your email"
            className={`auth-input ${errors.email ? 'auth-input-error' : ''}`}
            required
          />
          {errors.email && <span className="auth-error">{errors.email}</span>}
        </motion.div>

        <motion.div
          variants={formItemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
          className="auth-form-group"
        >
          <div className="auth-password-header">
            <label htmlFor="password" className="auth-label">
              Password
            </label>
            <button
              type="button"
              onClick={handleForgotPassword}
              className="auth-forgot-password"
            >
              Forgot password?
            </button>
          </div>
          <div className="auth-password-container">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({...errors, password: ''});
              }}
              placeholder="Enter your password"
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
          {errors.password && <span className="auth-error">{errors.password}</span>}
        </motion.div>

        <motion.div
          variants={formItemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
          className="auth-form-group auth-remember-me"
        >
          <label className="auth-checkbox-label">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
              className="auth-checkbox"
            />
            <span className="auth-checkbox-custom"></span>
            Remember me
          </label>
        </motion.div>

        <motion.div
          variants={formItemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
          className="auth-form-group"
        >
          <button
            type="submit"
            disabled={isLoading}
            className="auth-button"
          >
            {isLoading ? (
              <div className="auth-loading-container">
                <div className="auth-spinner"></div>
                Signing in...
              </div>
            ) : (
              'Sign In'
            )}
          </button>
        </motion.div>
      </form>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="auth-switch-container"
      >
        <p className="auth-switch-text">
          Don't have an account?{' '}
          <button
            onClick={() => setCurrentView('register')}
            className="auth-switch-button"
          >
            Create one here
          </button>
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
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
            onClick={() => handleSocialLogin('google')}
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
            onClick={() => handleSocialLogin('github')}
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

export default Login;