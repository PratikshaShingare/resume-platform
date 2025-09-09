import React from 'react';
import { motion } from 'framer-motion';
import { 
  DocumentTextIcon, 
  DocumentDuplicateIcon, 
  ArrowDownTrayIcon, 
  UserGroupIcon,
  ArrowRightIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

const Home = ({ setCurrentView, user }) => {
  const features = [
    {
      icon: <DocumentDuplicateIcon className="feature-icon" />, 
      title: 'Professional Templates',
      description: 'Choose from dozens of professionally designed templates tailored to your industry'
    },
    {
      icon: <ArrowDownTrayIcon className="feature-icon" />, 
      title: 'Easy Export',
      description: 'Download your resume as PDF, Word, or text format with one click'
    },
    {
      icon: <DocumentTextIcon className="feature-icon" />,
      title: 'AI-Powered Suggestions',
      description: 'Get intelligent suggestions for skills and content based on your industry'
    },
    {
      icon: <UserGroupIcon className="feature-icon" />,
      title: 'Career Focused',
      description: 'Designed by HR professionals to help you stand out to employers'
    }
  ];

  const steps = [
    {
      number: '1',
      title: 'Choose a Template',
      description: 'Select from our professional resume templates'
    },
    {
      number: '2',
      title: 'Fill in Your Details',
      description: 'Add your experience, education, and skills'
    },
    {
      number: '3',
      title: 'Customize & Review',
      description: 'Tailor your resume and get AI suggestions'
    },
    {
      number: '4',
      title: 'Download & Apply',
      description: 'Export your resume and start applying'
    }
  ];

  const handleGetStarted = () => {
    if (user) {
      setCurrentView('dashboard');
    } else {
      setCurrentView('register');
    }
  };

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Create Professional Resumes That Get You Hired
          </motion.h1>
          
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Build beautiful, professional resumes in minutes. Stand out from the crowd and land your dream job with our AI-powered resume builder.
          </motion.p>
          
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <button
              className="hero-button primary"
              onClick={handleGetStarted}
            >
              {user ? 'Go to Dashboard' : 'Get Started Free'}
              <ArrowRightIcon className="hero-button-icon" />
            </button>
            
            {!user && (
              <button
                className="hero-button secondary"
                onClick={() => setCurrentView('templates')}
              >
                View Templates
              </button>
            )}
          </motion.div>
        </div>
        
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <div className="resume-mockup">
            <div className="resume-header">
              <div className="resume-avatar"></div>
              <div className="resume-title">
                <div className="resume-name">John Doe</div>
                <div className="resume-role">Senior Software Engineer</div>
              </div>
            </div>
            <div className="resume-content">
              <div className="resume-section">
                <div className="resume-line"></div>
                <div className="resume-line short"></div>
              </div>
              <div className="resume-section">
                <div className="resume-line"></div>
                <div className="resume-line"></div>
                <div className="resume-line short"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose ResumeBuilder Pro?</h2>
          <p className="section-subtitle">
            Everything you need to create a professional resume that stands out
          </p>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="feature-icon-container">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="steps-section">
        <div className="container">
          <h2 className="section-title">Create Your Perfect Resume in 4 Simple Steps</h2>
          
          <div className="steps-grid">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="step-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="step-number">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="cta-title">Ready to Build Your Career?</h2>
            <p className="cta-subtitle">
              Join thousands of professionals who have landed their dream jobs with our resume builder
            </p>
            <button
              className="cta-button"
              onClick={handleGetStarted}
            >
              {user ? 'Continue Building' : 'Start Now - It\'s Free'}
              <ArrowRightIcon className="cta-button-icon" />
            </button>
            
            <div className="cta-features">
              <div className="cta-feature">
                <CheckIcon className="cta-feature-icon" />
                No credit card required
              </div>
              <div className="cta-feature">
                <CheckIcon className="cta-feature-icon" />
                14-day free trial of Pro features
              </div>
              <div className="cta-feature">
                <CheckIcon className="cta-feature-icon" />
                Cancel anytime
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;