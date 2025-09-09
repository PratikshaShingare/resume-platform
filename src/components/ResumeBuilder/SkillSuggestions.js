import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LightBulbIcon, 
  SparklesIcon, 
  XMarkIcon,
  MagnifyingGlassIcon,
  ArrowsPointingOutIcon
} from '@heroicons/react/24/outline';

const SkillSuggestions = ({ field, onSelectSkill, selectedSkills = [], maxSuggestions = 12 }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const skillCategories = {
    'ai-ml': [
      'Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'Deep Learning', 
      'Neural Networks', 'Data Science', 'NLP', 'Computer Vision', 'Scikit-learn',
      'Keras', 'OpenCV', 'Data Mining', 'Predictive Modeling', 'AI Ethics'
    ],
    'web-dev': [
      'JavaScript', 'React', 'Node.js', 'HTML', 'CSS', 'TypeScript', 'Vue.js', 
      'Angular', 'Express.js', 'REST APIs', 'GraphQL', 'Webpack', 'SASS', 
      'Bootstrap', 'Responsive Design', 'Web Performance'
    ],
    'mobile': [
      'React Native', 'Flutter', 'iOS', 'Android', 'Swift', 'Kotlin', 'Dart', 
      'Mobile UI/UX', 'Xcode', 'Android Studio', 'Cross-platform', 'App Store', 
      'Google Play', 'Mobile Security', 'Push Notifications'
    ],
    'design': [
      'Figma', 'Adobe XD', 'UI/UX Design', 'Wireframing', 'Prototyping', 
      'User Research', 'Design Systems', 'Adobe Creative Suite', 'Sketch',
      'User Testing', 'Interaction Design', 'Visual Design', 'Design Thinking',
      'Accessibility', 'Design Sprints'
    ],
    'data': [
      'SQL', 'Python', 'R', 'Data Visualization', 'Tableau', 'Power BI', 
      'Big Data', 'Data Analysis', 'Statistics', 'Pandas', 'NumPy', 
      'Data Warehousing', 'ETL', 'Business Intelligence', 'Data Governance'
    ],
    'devops': [
      'Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Jenkins', 'Terraform', 
      'Linux', 'Bash Scripting', 'Azure', 'Google Cloud', 'Ansible',
      'Monitoring', 'Infrastructure as Code', 'Cloud Security', 'Microservices'
    ],
    'marketing': [
      'SEO', 'Google Analytics', 'Content Marketing', 'Social Media', 
      'Email Marketing', 'PPC', 'Copywriting', 'CRM', 'Market Research',
      'Digital Strategy', 'Brand Management', 'Growth Hacking', 'A/B Testing',
      'Marketing Automation', 'Analytics'
    ],
    'business': [
      'Project Management', 'Agile', 'Scrum', 'Leadership', 'Strategic Planning',
      'Business Analysis', 'Stakeholder Management', 'Risk Management', 'Budgeting',
      'Change Management', 'Process Improvement', 'Team Management', 'Negotiation',
      'Presentation Skills', 'Business Development'
    ],
    'creative': [
      'Creative Writing', 'Graphic Design', 'Video Editing', 'Photography',
      'Illustration', 'Motion Graphics', 'Audio Production', 'Storytelling',
      'Content Creation', 'Brand Identity', 'Art Direction', 'Typography',
      'Color Theory', 'Visual Storytelling', 'Concept Development'
    ]
  };

  const fieldNameMap = {
    'ai-ml': 'AI & Machine Learning',
    'web-dev': 'Web Development',
    'mobile': 'Mobile Development',
    'design': 'Design & UX',
    'data': 'Data Science',
    'devops': 'DevOps & Cloud',
    'marketing': 'Digital Marketing',
    'business': 'Business & Management',
    'creative': 'Creative & Design'
  };

  const fieldSkills = skillCategories[field] || [];
  const displayName = fieldNameMap[field] || field.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());

  const filteredSkills = fieldSkills.filter(skill =>
    skill.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !selectedSkills.includes(skill)
  );

  const displayedSkills = showAll ? filteredSkills : filteredSkills.slice(0, maxSuggestions);
  const hasMoreSkills = filteredSkills.length > maxSuggestions && !showAll;

  const skillLevels = {
    beginner: ['HTML', 'CSS', 'Microsoft Office', 'Email', 'Social Media', 'Customer Service'],
    intermediate: ['JavaScript', 'Python', 'Project Management', 'Data Analysis', 'Content Writing'],
    advanced: ['Machine Learning', 'Cloud Architecture', 'AI Development', 'DevOps', 'Strategic Planning']
  };

  const getSkillLevel = (skill) => {
    if (skillLevels.beginner.some(s => skill.toLowerCase().includes(s.toLowerCase()))) {
      return 'beginner';
    }
    if (skillLevels.advanced.some(s => skill.toLowerCase().includes(s.toLowerCase()))) {
      return 'advanced';
    }
    return 'intermediate';
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'beginner': return '#10B981';
      case 'intermediate': return '#F59E0B';
      case 'advanced': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getLevelLabel = (level) => {
    switch (level) {
      case 'beginner': return 'Beginner';
      case 'intermediate': return 'Intermediate';
      case 'advanced': return 'Advanced';
      default: return '';
    }
  };

  useEffect(() => {
    if (field) {
      setIsExpanded(true);
    }
  }, [field]);

  if (!field) return null;

  const containerVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: {
        duration: 0.3,
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="skill-suggestions"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="skill-suggestions-header">
        <div className="skill-suggestions-title-container">
          <LightBulbIcon className="skill-suggestions-icon" />
          <h3 className="skill-suggestions-title">
            Suggested {displayName} Skills
          </h3>
          <span className="skill-suggestions-count">
            {filteredSkills.length} skills available
          </span>
        </div>
        
        <button
          className="skill-suggestions-toggle"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label={isExpanded ? 'Collapse suggestions' : 'Expand suggestions'}
        >
          <ArrowsPointingOutIcon className="skill-suggestions-toggle-icon" />
        </button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="skill-suggestions-content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="skill-suggestions-search">
              <MagnifyingGlassIcon className="skill-suggestions-search-icon" />
              <input
                type="text"
                placeholder={`Search ${displayName} skills...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="skill-suggestions-search-input"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="skill-suggestions-search-clear"
                  aria-label="Clear search"
                >
                  <XMarkIcon className="skill-suggestions-search-clear-icon" />
                </button>
              )}
            </div>

            {displayedSkills.length > 0 ? (
              <>
                <div className="skill-suggestions-grid">
                  {displayedSkills.map((skill, index) => {
                    const level = getSkillLevel(skill);
                    const levelColor = getLevelColor(level);
                    
                    return (
                      <motion.button
                        key={skill}
                        className="skill-suggestion"
                        onClick={() => onSelectSkill(skill)}
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        title={`Add ${skill} (${getLevelLabel(level)})`}
                      >
                        <span className="skill-suggestion-text">{skill}</span>
                        <span 
                          className="skill-suggestion-level"
                          style={{ backgroundColor: levelColor }}
                          title={getLevelLabel(level)}
                        >
                          {getLevelLabel(level).charAt(0)}
                        </span>
                        <SparklesIcon className="skill-suggestion-sparkle" />
                      </motion.button>
                    );
                  })}
                </div>

                {hasMoreSkills && (
                  <button
                    className="skill-suggestions-show-more"
                    onClick={() => setShowAll(true)}
                  >
                    +{filteredSkills.length - maxSuggestions} more skills
                  </button>
                )}

                {showAll && (
                  <button
                    className="skill-suggestions-show-less"
                    onClick={() => setShowAll(false)}
                  >
                    Show less
                  </button>
                )}
              </>
            ) : (
              <div className="skill-suggestions-empty">
                <p>No skills found matching "{searchTerm}"</p>
                <p className="skill-suggestions-empty-sub">
                  Try a different search term or check the spelling
                </p>
              </div>
            )}

            <div className="skill-suggestions-legend">
              <span className="skill-suggestions-legend-title">Skill levels:</span>
              <div className="skill-suggestions-legend-items">
                <div className="skill-suggestions-legend-item">
                  <span 
                    className="skill-suggestions-legend-dot"
                    style={{ backgroundColor: getLevelColor('beginner') }}
                  ></span>
                  Beginner
                </div>
                <div className="skill-suggestions-legend-item">
                  <span 
                    className="skill-suggestions-legend-dot"
                    style={{ backgroundColor: getLevelColor('intermediate') }}
                  ></span>
                  Intermediate
                </div>
                <div className="skill-suggestions-legend-item">
                  <span 
                    className="skill-suggestions-legend-dot"
                    style={{ backgroundColor: getLevelColor('advanced') }}
                  ></span>
                  Advanced
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SkillSuggestions;