import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  XMarkIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

function Notification({ notification, onClose }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (notification.show) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => onClose(), 300);
      }, notification.duration || 5000);

      return () => clearTimeout(timer);
    }
  }, [notification.show, notification.duration, onClose]);

  const getNotificationIcon = () => {
    if (notification.error) {
      return <ExclamationTriangleIcon className="notification-icon" />;
    }
    
    switch (notification.type) {
      case 'success':
        return <CheckCircleIcon className="notification-icon" />;
      case 'warning':
        return <ExclamationTriangleIcon className="notification-icon" />;
      case 'info':
        return <InformationCircleIcon className="notification-icon" />;
      default:
        return <CheckCircleIcon className="notification-icon" />;
    }
  };

  const getNotificationClass = () => {
    if (notification.error) return 'error';
    
    switch (notification.type) {
      case 'success':
        return 'success';
      case 'warning':
        return 'warning';
      case 'info':
        return 'info';
      default:
        return 'success';
    }
  };

  const notificationVariants = {
    hidden: {
      opacity: 0,
      x: 300,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        type: "spring",
        stiffness: 500,
        damping: 30
      }
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={`notification ${getNotificationClass()}`}
          variants={notificationVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          role="alert"
          aria-live="assertive"
        >
          <div className="notification-content">
            <div className="notification-icon-container">
              {getNotificationIcon()}
            </div>
            <div className="notification-body">
              <h4 className="notification-title">
                {notification.title || (notification.error ? 'Error' : 'Success')}
              </h4>
              <p className="notification-message">{notification.message}</p>
            </div>
            <button
              className="notification-close"
              onClick={() => {
                setIsVisible(false);
                setTimeout(() => onClose(), 300);
              }}
              aria-label="Close notification"
            >
              <XMarkIcon className="notification-close-icon" />
            </button>
          </div>
          
          {notification.duration && (
            <motion.div 
              className="notification-progress"
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: (notification.duration - 300) / 1000, ease: "linear" }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Notification;