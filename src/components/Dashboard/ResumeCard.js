import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  DocumentTextIcon, 
  PencilIcon, 
  ArrowDownTrayIcon, 
  TrashIcon,
  EyeIcon,
  ClockIcon,
  DocumentDuplicateIcon
} from '@heroicons/react/24/outline';

function ResumeCard({ resume, onEdit, onDownload, onDelete, onView, onDuplicate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return formatDate(dateString);
  };

  const handleDownload = (format = 'pdf') => {
    if (onDownload) {
      onDownload(resume.id, format);
    }
  };

  const handleDuplicate = () => {
    if (onDuplicate) {
      onDuplicate(resume.id);
      setIsMenuOpen(false);
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(resume.id);
      setIsMenuOpen(false);
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(resume.id);
    }
  };

  const handleView = () => {
    if (onView) {
      onView(resume.id);
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    hover: {
      y: -5,
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    }
  };

  const menuVariants = {
    hidden: { opacity: 0, scale: 0.95, y: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      className="resume-card"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      layout
    >
      <div className="resume-card-header">
        <div className="resume-card-icon">
          <DocumentTextIcon className="resume-card-icon-svg" />
        </div>
        <div className="resume-card-header-content">
          <h3 className="resume-card-title" title={resume.title}>
            {resume.title}
          </h3>
          {resume.category && (
            <span className="resume-card-category">{resume.category}</span>
          )}
        </div>
        <button
          className="resume-card-menu-button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="More options"
        >
          <span className="resume-card-menu-dots"></span>
        </button>
      </div>

      {isMenuOpen && (
        <motion.div
          className="resume-card-menu"
          variants={menuVariants}
          initial="hidden"
          animate="visible"
        >
          <button className="resume-card-menu-item" onClick={handleDuplicate}>
            <DocumentDuplicateIcon className="resume-card-menu-icon" />
            Duplicate
          </button>
          <button className="resume-card-menu-item" onClick={handleDelete}>
            <TrashIcon className="resume-card-menu-icon" />
            Delete
          </button>
        </motion.div>
      )}

      <div className="resume-card-content">
        <div className="resume-card-details">
          <div className="resume-card-detail">
            <ClockIcon className="resume-card-detail-icon" />
            <span className="resume-card-detail-text">
              Modified {getTimeAgo(resume.lastModified)}
            </span>
          </div>
          <div className="resume-card-detail">
            <span className="resume-card-detail-label">Version:</span>
            <span className="resume-card-detail-value">v{resume.version}</span>
          </div>
          {resume.description && (
            <div className="resume-card-description">
              {resume.description}
            </div>
          )}
        </div>

        {resume.progress && (
          <div className="resume-card-progress">
            <div className="resume-card-progress-bar">
              <motion.div 
                className="resume-card-progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${resume.progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
            <span className="resume-card-progress-text">{resume.progress}% complete</span>
          </div>
        )}
      </div>

      <div className="resume-card-actions">
        <motion.button
          className="resume-card-action resume-card-action-secondary"
          onClick={handleView}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Preview resume"
        >
          <EyeIcon className="resume-card-action-icon" />
          Preview
        </motion.button>
        
        <motion.button
          className="resume-card-action resume-card-action-primary"
          onClick={handleEdit}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Edit resume"
        >
          <PencilIcon className="resume-card-action-icon" />
          Edit
        </motion.button>

        <div className="resume-card-download-dropdown">
          <motion.button
            className="resume-card-action resume-card-action-download"
            onClick={() => handleDownload()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Download PDF"
          >
            <ArrowDownTrayIcon className="resume-card-action-icon" />
            PDF
          </motion.button>
          
          <button
            className="resume-card-download-options-button"
            onClick={() => setIsMenuOpen(false)}
            title="More download options"
          >
            ˅
          </button>
          
          <div className="resume-card-download-options">
            <button onClick={() => handleDownload('docx')}>DOCX</button>
            <button onClick={() => handleDownload('txt')}>TXT</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ResumeCard;