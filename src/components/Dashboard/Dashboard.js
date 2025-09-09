import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ResumeCard from './ResumeCard';
import { PlusIcon, DocumentTextIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';

function Dashboard({ resumes, setCurrentView, onEditResume, onDeleteResume, onDownloadResume }) {
  const [sortBy, setSortBy] = useState('date');
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredResumes = resumes
    .filter(resume => {
      if (filter === 'all') return true;
      if (filter === 'recent' && isRecent(resume.lastModified)) return true;
      return resume.category === filter;
    })
    .filter(resume => 
      resume.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resume.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.lastModified) - new Date(a.lastModified);
      if (sortBy === 'name') return a.title.localeCompare(b.title);
      return 0;
    });

  const isRecent = (date) => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return new Date(date) > sevenDaysAgo;
  };

  const getResumeStats = () => {
    return {
      total: resumes.length,
      recent: resumes.filter(resume => isRecent(resume.lastModified)).length,
      categories: [...new Set(resumes.map(resume => resume.category || 'uncategorized'))]
    };
  };

  const stats = getResumeStats();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const emptyStateVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      className="dashboard"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="dashboard-header" variants={itemVariants}>
        <div className="dashboard-header-content">
          <h1 className="dashboard-title">Your Resumes</h1>
          <p className="dashboard-subtitle">Manage and edit your professional resumes</p>
        </div>
        <motion.button 
          className="dashboard-button"
          onClick={() => setCurrentView('builder')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <PlusIcon className="dashboard-button-icon" />
          Create New Resume
        </motion.button>
      </motion.div>

      {resumes.length > 0 && (
        <motion.div className="dashboard-stats" variants={itemVariants}>
          <div className="dashboard-stat">
            <span className="dashboard-stat-number">{stats.total}</span>
            <span className="dashboard-stat-label">Total Resumes</span>
          </div>
          <div className="dashboard-stat">
            <span className="dashboard-stat-number">{stats.recent}</span>
            <span className="dashboard-stat-label">Recent Updates</span>
          </div>
          <div className="dashboard-stat">
            <span className="dashboard-stat-number">{stats.categories.length}</span>
            <span className="dashboard-stat-label">Categories</span>
          </div>
        </motion.div>
      )}

      {resumes.length > 0 && (
        <motion.div className="dashboard-controls" variants={itemVariants}>
          <div className="dashboard-search">
            <input
              type="text"
              placeholder="Search resumes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="dashboard-search-input"
            />
          </div>
          
          <div className="dashboard-filters">
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="dashboard-filter-select"
            >
              <option value="date">Sort by Date</option>
              <option value="name">Sort by Name</option>
            </select>
            
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="dashboard-filter-select"
            >
              <option value="all">All Resumes</option>
              <option value="recent">Recent</option>
              {stats.categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </motion.div>
      )}

      <motion.div className="resume-cards-container" variants={containerVariants}>
        <AnimatePresence mode="wait">
          {filteredResumes.length > 0 ? (
            filteredResumes.map((resume, index) => (
              <motion.div
                key={resume.id}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                transition={{ delay: index * 0.1 }}
                layout
              >
                <ResumeCard 
                  resume={resume} 
                  onEdit={onEditResume}
                  onDelete={onDeleteResume}
                  onDownload={onDownloadResume}
                />
              </motion.div>
            ))
          ) : resumes.length > 0 ? (
            <motion.div 
              className="dashboard-no-results"
              variants={emptyStateVariants}
            >
              <AdjustmentsHorizontalIcon className="dashboard-no-results-icon" />
              <h3 className="dashboard-no-results-title">No matching resumes found</h3>
              <p className="dashboard-no-results-text">
                Try adjusting your search or filter criteria
              </p>
              <button 
                className="dashboard-no-results-button"
                onClick={() => {
                  setSearchTerm('');
                  setFilter('all');
                }}
              >
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <motion.div 
              className="dashboard-empty"
              variants={emptyStateVariants}
            >
              <div className="dashboard-empty-icon">
                <DocumentTextIcon className="dashboard-empty-icon-svg" />
              </div>
              <h3 className="dashboard-empty-title">You haven't created any resumes yet</h3>
              <p className="dashboard-empty-text">
                Start building your professional resume to showcase your skills and experience
              </p>
              <motion.button 
                className="dashboard-empty-button"
                onClick={() => setCurrentView('builder')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Create Your First Resume
              </motion.button>
              
              <div className="dashboard-empty-features">
                <h4 className="dashboard-empty-features-title">Why create with us?</h4>
                <ul className="dashboard-empty-features-list">
                  <li>Professional templates</li>
                  <li>AI-powered suggestions</li>
                  <li>Easy PDF export</li>
                  <li>Multiple versions</li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {resumes.length > 0 && (
        <motion.div className="dashboard-actions" variants={itemVariants}>
          <button 
            className="dashboard-action-button"
            onClick={() => setCurrentView('templates')}
          >
            Browse Templates
          </button>
          <button 
            className="dashboard-action-button"
            onClick={() => setCurrentView('builder')}
          >
            Create Another Resume
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}

export default Dashboard;