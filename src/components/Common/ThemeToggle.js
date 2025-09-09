import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';


function ThemeToggle({ isDark, onToggle }) {
  const [isHovered, setIsHovered] = useState(false);

  const toggleVariants = {
    light: { rotate: 0, scale: 1 },
    dark: { rotate: 180, scale: 1.1 }
  };

  const iconVariants = {
    light: { opacity: 1, scale: 1 },
    dark: { opacity: 1, scale: 1 }
  };

  const textVariants = {
    hidden: { opacity: 0, width: 0 },
    visible: { 
      opacity: 1, 
      width: 'auto',
      transition: {
        delay: 0.1
      }
    }
  };

  return (
    <motion.button 
      className="theme-toggle"
      onClick={onToggle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      initial={false}
      animate={isDark ? 'dark' : 'light'}
      variants={toggleVariants}
    >
      <motion.div className="theme-icon-container">
        <AnimatePresence mode="wait">
          {isDark ? (
            <motion.div
              key="sun"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              <SunIcon className="theme-icon" />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ opacity: 0, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -90 }}
              transition={{ duration: 0.2 }}
            >
              <MoonIcon className="theme-icon" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      
      <AnimatePresence>
        {isHovered && (
          <motion.span 
            className="theme-text"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={textVariants}
          >
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </motion.span>
        )}
      </AnimatePresence>
      
      <div className="theme-track">
        <motion.div 
          className="theme-thumb"
          animate={{ x: isDark ? '100%' : '0%' }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </div>
    </motion.button>
  );
}

export default ThemeToggle;