import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

function Header({ user, onLogout, setCurrentView, isDark, onToggleTheme }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavigation = (view) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  };

  const logoVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    tap: {
      scale: 0.95
    }
  };

  const navItemVariants = {
    hover: {
      y: -2,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    }
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.header 
      className="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="header-content">
        <motion.div 
          className="header-logo"
          onClick={() => handleNavigation('home')}
          variants={logoVariants}
          whileHover="hover"
          whileTap="tap"
        >
          <i className="fas fa-file-alt"></i>
          <span>ResumeBuilder Pro</span>
        </motion.div>

        <nav className="header-nav">
          <ul className="header-nav-list">
            {user ? (
              <>
                <motion.li className="header-nav-item" variants={navItemVariants} whileHover="hover">
                  <a href="#" onClick={() => handleNavigation('dashboard')} className="header-nav-link">
                    Dashboard
                  </a>
                </motion.li>
                <motion.li className="header-nav-item" variants={navItemVariants} whileHover="hover">
                  <a href="#" onClick={() => handleNavigation('builder')} className="header-nav-link">
                    Create Resume
                  </a>
                </motion.li>
                <motion.li className="header-nav-item" variants={navItemVariants} whileHover="hover">
                  <a href="#" onClick={() => handleNavigation('templates')} className="header-nav-link">
                    Templates
                  </a>
                </motion.li>
                <motion.li className="header-nav-item" variants={navItemVariants} whileHover="hover">
                  <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
                </motion.li>
                <motion.li className="header-nav-item" variants={navItemVariants} whileHover="hover">
                  <a href="#" onClick={onLogout} className="header-nav-link header-nav-button">
                    Logout
                  </a>
                </motion.li>
              </>
            ) : (
              <>
                <motion.li className="header-nav-item" variants={navItemVariants} whileHover="hover">
                  <a href="#" onClick={() => handleNavigation('home')} className="header-nav-link">
                    Home
                  </a>
                </motion.li>
                <motion.li className="header-nav-item" variants={navItemVariants} whileHover="hover">
                  <a href="#" onClick={() => handleNavigation('templates')} className="header-nav-link">
                    Templates
                  </a>
                </motion.li>
                <motion.li className="header-nav-item" variants={navItemVariants} whileHover="hover">
                  <a href="#" onClick={() => handleNavigation('pricing')} className="header-nav-link">
                    Pricing
                  </a>
                </motion.li>
                <motion.li className="header-nav-item" variants={navItemVariants} whileHover="hover">
                  <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
                </motion.li>
                <motion.li className="header-nav-item" variants={navItemVariants} whileHover="hover">
                  <a href="#" onClick={() => handleNavigation('login')} className="header-nav-link">
                    Login
                  </a>
                </motion.li>
                <motion.li className="header-nav-item" variants={navItemVariants} whileHover="hover">
                  <a href="#" onClick={() => handleNavigation('register')} className="header-nav-link header-nav-button">
                    Register
                  </a>
                </motion.li>
              </>
            )}
          </ul>
        </nav>

        <button 
          className="header-mobile-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className={`header-mobile-icon ${isMobileMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="header-mobile-menu"
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <nav className="header-mobile-nav">
              {user ? (
                <>
                  <a href="#" onClick={() => handleNavigation('dashboard')} className="header-mobile-link">
                    Dashboard
                  </a>
                  <a href="#" onClick={() => handleNavigation('builder')} className="header-mobile-link">
                    Create Resume
                  </a>
                  <a href="#" onClick={() => handleNavigation('templates')} className="header-mobile-link">
                    Templates
                  </a>
                  <div className="header-mobile-theme">
                    <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
                  </div>
                  <a href="#" onClick={onLogout} className="header-mobile-link header-mobile-button">
                    Logout
                  </a>
                </>
              ) : (
                <>
                  <a href="#" onClick={() => handleNavigation('home')} className="header-mobile-link">
                    Home
                  </a>
                  <a href="#" onClick={() => handleNavigation('templates')} className="header-mobile-link">
                    Templates
                  </a>
                  <a href="#" onClick={() => handleNavigation('pricing')} className="header-mobile-link">
                    Pricing
                  </a>
                  <div className="header-mobile-theme">
                    <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
                  </div>
                  <a href="#" onClick={() => handleNavigation('login')} className="header-mobile-link">
                    Login
                  </a>
                  <a href="#" onClick={() => handleNavigation('register')} className="header-mobile-link header-mobile-button">
                    Register
                  </a>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Header;