import React from 'react';
import { motion } from 'framer-motion';

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <motion.footer 
      className="footer"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={footerVariants}
    >
      <div className="footer-content">
        <motion.div className="footer-section" variants={itemVariants}>
          <div className="footer-brand">
            <div className="footer-logo">
              <i className="fas fa-file-alt"></i>
              <span>ResumeBuilder Pro</span>
            </div>
            <p className="footer-text">
              Create professional resumes in minutes. Stand out from the crowd and land your dream job.
            </p>
            <div className="footer-social">
              <motion.a 
                href="#" 
                className="footer-social-link"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Follow us on Facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </motion.a>
              <motion.a 
                href="#" 
                className="footer-social-link"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Follow us on Twitter"
              >
                <i className="fab fa-twitter"></i>
              </motion.a>
              <motion.a 
                href="#" 
                className="footer-social-link"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Follow us on LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
              </motion.a>
              <motion.a 
                href="#" 
                className="footer-social-link"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Follow us on Instagram"
              >
                <i className="fab fa-instagram"></i>
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div className="footer-section" variants={itemVariants}>
          <h3 className="footer-heading">Quick Links</h3>
          <div className="footer-links">
            <motion.a href="#" className="footer-link" whileHover={{ x: 5 }}>Home</motion.a>
            <motion.a href="#" className="footer-link" whileHover={{ x: 5 }}>Templates</motion.a>
            <motion.a href="#" className="footer-link" whileHover={{ x: 5 }}>Pricing</motion.a>
            <motion.a href="#" className="footer-link" whileHover={{ x: 5 }}>Contact</motion.a>
          </div>
        </motion.div>

        <motion.div className="footer-section" variants={itemVariants}>
          <h3 className="footer-heading">Resources</h3>
          <div className="footer-links">
            <motion.a href="#" className="footer-link" whileHover={{ x: 5 }}>Resume Tips</motion.a>
            <motion.a href="#" className="footer-link" whileHover={{ x: 5 }}>Cover Letters</motion.a>
            <motion.a href="#" className="footer-link" whileHover={{ x: 5 }}>Interview Prep</motion.a>
            <motion.a href="#" className="footer-link" whileHover={{ x: 5 }}>Career Advice</motion.a>
          </div>
        </motion.div>

        <motion.div className="footer-section" variants={itemVariants}>
          <h3 className="footer-heading">Contact Us</h3>
          <div className="footer-contact">
            <motion.div className="footer-contact-item" whileHover={{ x: 3 }}>
              <i className="fas fa-envelope"></i>
              <span>support@resumebuilderpro.com</span>
            </motion.div>
            <motion.div className="footer-contact-item" whileHover={{ x: 3 }}>
              <i className="fas fa-phone"></i>
              <span>+1 (555) 123-4567</span>
            </motion.div>
            <motion.div className="footer-contact-item" whileHover={{ x: 3 }}>
              <i className="fas fa-map-marker-alt"></i>
              <span>123 Resume Street, Career City</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="footer-bottom"
        variants={itemVariants}
      >
        <div className="footer-bottom-content">
          <p className="footer-bottom-text">
            &copy; {currentYear} ResumeBuilder Pro. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <motion.a href="#" className="footer-bottom-link" whileHover={{ y: -2 }}>Privacy Policy</motion.a>
            <motion.a href="#" className="footer-bottom-link" whileHover={{ y: -2 }}>Terms of Service</motion.a>
            <motion.a href="#" className="footer-bottom-link" whileHover={{ y: -2 }}>Cookie Policy</motion.a>
          </div>
        </div>
      </motion.div>
    </motion.footer>
  );
}

export default Footer;