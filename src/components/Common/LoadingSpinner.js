import React from 'react';

const LoadingSpinner = ({ overlay = false, size = 'medium', message = 'Loading...' }) => {
  return (
    <div className={`loading-spinner ${overlay ? 'loading-spinner-overlay' : ''} loading-spinner-${size}`}>
      <div className="loading-spinner-content">
        <div className="loading-spinner-animation"></div>
        {message && <p className="loading-spinner-message">{message}</p>}
      </div>
    </div>
  );
};

export default LoadingSpinner;