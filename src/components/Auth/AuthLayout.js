import React from 'react';
import { motion } from 'framer-motion';

const AuthLayout = ({ children, title, subtitle }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 120
      }
    }
  };

  const logoVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    }
  };

  const blobVariants = {
    animate: {
      x: ["0%", "5%", "0%", "-5%", "0%"],
      y: ["0%", "10%", "5%", "15%", "0%"],
      scale: [1, 1.1, 1.05, 1.15, 1],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          ease: "easeInOut"
        },
        y: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 15,
          ease: "easeInOut"
        },
        scale: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 18,
          ease: "easeInOut"
        }
      }
    }
  };

  return (
    <div className="auth-background">
      <div className="auth-animated-background">
        <motion.div
          className="auth-blob auth-blob-1"
          variants={blobVariants}
          animate="animate"
        />
        <motion.div
          className="auth-blob auth-blob-2"
          variants={blobVariants}
          animate="animate"
          transition={{ delay: 2 }}
        />
        <motion.div
          className="auth-blob auth-blob-3"
          variants={blobVariants}
          animate="animate"
          transition={{ delay: 4 }}
        />
        <motion.div
          className="auth-blob auth-blob-4"
          variants={blobVariants}
          animate="animate"
          transition={{ delay: 1 }}
        />
      </div>

      <motion.div
        className="auth-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className="auth-card"
          variants={itemVariants}
          whileHover={{ y: -5 }}
        >
          <div className="auth-header">
            <motion.div
              className="auth-logo"
              variants={logoVariants}
            >
              <svg className="auth-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </motion.div>
            
            <motion.h1 className="auth-title" variants={itemVariants}>
              {title}
            </motion.h1>
            <motion.p className="auth-subtitle" variants={itemVariants}>
              {subtitle}
            </motion.p>
          </div>

          <motion.div 
            className="auth-content"
            variants={containerVariants}
          >
            {children}
          </motion.div>
        </motion.div>

        <motion.div 
          className="auth-footer"
          variants={itemVariants}
        >
          <p className="auth-footer-text">
            © 2024 ResumeBuilder Pro. Craft your career story.
          </p>
          <div className="auth-footer-links">
            <a href="/privacy">Privacy Policy</a>
            <span>•</span>
            <a href="/terms">Terms of Service</a>
            <span>•</span>
            <a href="/contact">Contact Us</a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AuthLayout;