import React from 'react';
import { motion } from 'framer-motion';
import { DocumentTextIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const Templates = ({ setCurrentView }) => {
  const templates = [
    {
      id: 1,
      name: 'Professional',
      category: 'All Industries',
      description: 'Clean and modern design suitable for any profession',
      preview: '👔',
      color: '#4361ee'
    },
    {
      id: 2,
      name: 'Creative',
      category: 'Design & Arts',
      description: 'Modern layout perfect for creative professionals',
      preview: '🎨',
      color: '#f59e0b'
    },
    {
      id: 3,
      name: 'Executive',
      category: 'Business',
      description: 'Elegant design for executives and managers',
      preview: '💼',
      color: '#10b981'
    },
    {
      id: 4,
      name: 'Minimalist',
      category: 'All Industries',
      description: 'Simple and clean design that focuses on content',
      preview: '✨',
      color: '#ef4444'
    },
    {
      id: 5,
      name: 'Academic',
      category: 'Education',
      description: 'Traditional layout for academic and research positions',
      preview: '📚',
      color: '#8b5cf6'
    },
    {
      id: 6,
      name: 'Technical',
      category: 'IT & Engineering',
      description: 'Structured layout for technical professionals',
      preview: '⚙️',
      color: '#06b6d4'
    }
  ];

  const handleUseTemplate = (templateId) => {
    setCurrentView('builder');
  };

  return (
    <div className="templates-page">
      <div className="templates-header">
        <button 
          className="templates-back-button"
          onClick={() => setCurrentView('dashboard')}
        >
          <ArrowLeftIcon className="templates-back-icon" />
          Back to Dashboard
        </button>
        
        <div className="templates-title-section">
          <h1 className="templates-title">Resume Templates</h1>
          <p className="templates-subtitle">
            Choose from professionally designed templates to create your perfect resume
          </p>
        </div>
      </div>

      <div className="templates-grid">
        {templates.map((template) => (
          <motion.div
            key={template.id}
            className="template-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <div 
              className="template-preview"
              style={{ backgroundColor: template.color }}
            >
              <span className="template-preview-icon">{template.preview}</span>
            </div>
            
            <div className="template-content">
              <h3 className="template-name">{template.name}</h3>
              <span className="template-category">{template.category}</span>
              <p className="template-description">{template.description}</p>
              
              <button
                className="template-use-button"
                onClick={() => handleUseTemplate(template.id)}
              >
                <DocumentTextIcon className="template-use-icon" />
                Use Template
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Templates;