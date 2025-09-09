import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PlusIcon, 
  TrashIcon, 
  DocumentArrowDownIcon,
  DocumentTextIcon,
  BuildingLibraryIcon,
  BriefcaseIcon,
  StarIcon,
  UserIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';
import SkillSuggestions from './SkillSuggestions';

function ResumeBuilder({ setCurrentView, editingResume, onSaveResume }) {
  const [activeTab, setActiveTab] = useState('personal');
  const [progress, setProgress] = useState(0);
  const [skillField, setSkillField] = useState('');
  const [newSkill, setNewSkill] = useState('');
  
  const [personalInfo, setPersonalInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    summary: ''
  });
  
  const [education, setEducation] = useState([
    { id: Date.now(), institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '', description: '', current: false }
  ]);
  
  const [experience, setExperience] = useState([
    { id: Date.now(), company: '', position: '', startDate: '', endDate: '', description: '', current: false }
  ]);
  
  const [skills, setSkills] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingResume) {
      setPersonalInfo(editingResume.personalInfo || personalInfo);
      setEducation(editingResume.education || education);
      setExperience(editingResume.experience || experience);
      setSkills(editingResume.skills || skills);
    }
  }, [editingResume]);

  useEffect(() => {
    calculateProgress();
  }, [personalInfo, education, experience, skills]);

  const calculateProgress = () => {
    let totalFields = 0;
    let completedFields = 0;

    const personalFields = ['firstName', 'lastName', 'email', 'summary'];
    totalFields += personalFields.length;
    completedFields += personalFields.filter(field => personalInfo[field].trim()).length;

    education.forEach(edu => {
      const eduFields = ['institution', 'degree', 'fieldOfStudy'];
      totalFields += eduFields.length;
      completedFields += eduFields.filter(field => edu[field].trim()).length;
    });

    experience.forEach(exp => {
      const expFields = ['company', 'position'];
      totalFields += expFields.length;
      completedFields += expFields.filter(field => exp[field].trim()).length;
    });

    totalFields += 3;
    completedFields += Math.min(skills.length, 3);

    const calculatedProgress = Math.round((completedFields / totalFields) * 100);
    setProgress(Math.min(calculatedProgress, 100));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!personalInfo.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!personalInfo.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!personalInfo.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(personalInfo.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!personalInfo.summary.trim()) {
      newErrors.summary = 'Professional summary is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addEducation = () => {
    setEducation([...education, { 
      id: Date.now(), 
      institution: '', 
      degree: '', 
      fieldOfStudy: '', 
      startDate: '', 
      endDate: '', 
      description: '',
      current: false
    }]);
  };

  const removeEducation = (index) => {
    if (education.length > 1) {
      const newEducation = [...education];
      newEducation.splice(index, 1);
      setEducation(newEducation);
    }
  };

  const addExperience = () => {
    setExperience([...experience, { 
      id: Date.now(), 
      company: '', 
      position: '', 
      startDate: '', 
      endDate: '', 
      description: '',
      current: false
    }]);
  };

  const removeExperience = (index) => {
    if (experience.length > 1) {
      const newExperience = [...experience];
      newExperience.splice(index, 1);
      setExperience(newExperience);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (index) => {
    const newSkills = [...skills];
    newSkills.splice(index, 1);
    setSkills(newSkills);
  };

  const handleSelectSuggestedSkill = (skill) => {
    if (!skills.includes(skill)) {
      setSkills([...skills, skill]);
    }
  };

  const handleSave = () => {
    if (validateForm()) {
      const resumeData = {
        id: editingResume?.id || Date.now(),
        title: `${personalInfo.firstName} ${personalInfo.lastName} - Resume`,
        personalInfo,
        education,
        experience,
        skills,
        lastModified: new Date().toISOString(),
        version: editingResume ? editingResume.version + 1 : 1,
        progress
      };

      if (onSaveResume) {
        onSaveResume(resumeData);
      }
      
      setCurrentView('dashboard');
    }
  };

  const handleDownload = () => {
    alert('PDF download functionality would be implemented here!');
  };

  const handleKeyPress = (e, callback) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      callback();
    }
  };

  const tabVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 }
  };

  const tabItems = [
    { id: 'personal', label: 'Personal', icon: UserIcon },
    { id: 'education', label: 'Education', icon: BuildingLibraryIcon },
    { id: 'experience', label: 'Experience', icon: BriefcaseIcon },
    { id: 'skills', label: 'Skills', icon: StarIcon }
  ];

  return (
    <motion.div 
      className="resume-builder"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="builder-header">
        <div className="builder-header-content">
          <button 
            className="builder-back-button"
            onClick={() => setCurrentView('dashboard')}
          >
            <ArrowLeftIcon className="builder-back-icon" />
            Back to Dashboard
          </button>
          
          <div className="builder-title-section">
            <h1 className="builder-title">
              {editingResume ? 'Edit Resume' : 'Create Your Professional Resume'}
            </h1>
            <p className="builder-subtitle">
              {editingResume ? 'Update your resume details' : 'Fill in the details below to build your resume'}
            </p>
          </div>

          <div className="builder-progress">
            <div className="builder-progress-bar">
              <motion.div 
                className="builder-progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="builder-progress-text">{progress}% Complete</span>
          </div>
        </div>
      </div>

      <div className="builder-tabs">
        {tabItems.map((tab) => (
          <motion.button
            key={tab.id}
            className={`builder-tab ${activeTab === tab.id ? 'builder-tab-active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <tab.icon className="builder-tab-icon" />
            {tab.label}
          </motion.button>
        ))}
      </div>

      <div className="builder-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.2 }}
            className="form-section"
          >
            {activeTab === 'personal' && (
              <>
                <h3 className="form-section-title">
                  <UserIcon className="form-section-icon" />
                  Personal Information
                </h3>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="firstName" className="form-label">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      value={personalInfo.firstName}
                      onChange={(e) => setPersonalInfo({...personalInfo, firstName: e.target.value})}
                      placeholder="John"
                      className={`form-input ${errors.firstName ? 'form-input-error' : ''}`}
                    />
                    {errors.firstName && <span className="form-error">{errors.firstName}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName" className="form-label">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      value={personalInfo.lastName}
                      onChange={(e) => setPersonalInfo({...personalInfo, lastName: e.target.value})}
                      placeholder="Doe"
                      className={`form-input ${errors.lastName ? 'form-input-error' : ''}`}
                    />
                    {errors.lastName && <span className="form-error">{errors.lastName}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={personalInfo.email}
                      onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
                      placeholder="john.doe@example.com"
                      className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      value={personalInfo.phone}
                      onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
                      placeholder="+1 (555) 123-4567"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="address" className="form-label">Address</label>
                  <input
                    type="text"
                    id="address"
                    value={personalInfo.address}
                    onChange={(e) => setPersonalInfo({...personalInfo, address: e.target.value})}
                    placeholder="123 Main St, City, State, ZIP"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="linkedin" className="form-label">LinkedIn</label>
                  <input
                    type="url"
                    id="linkedin"
                    value={personalInfo.linkedin}
                    onChange={(e) => setPersonalInfo({...personalInfo, linkedin: e.target.value})}
                    placeholder="https://linkedin.com/in/johndoe"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="summary" className="form-label">
                    Professional Summary *
                  </label>
                  <textarea
                    id="summary"
                    rows="4"
                    value={personalInfo.summary}
                    onChange={(e) => setPersonalInfo({...personalInfo, summary: e.target.value})}
                    placeholder="Experienced software developer with 5+ years in web development..."
                    className={`form-textarea ${errors.summary ? 'form-input-error' : ''}`}
                  />
                  {errors.summary && <span className="form-error">{errors.summary}</span>}
                  <div className="form-help">Describe your professional background and strengths</div>
                </div>
              </>
            )}

            {activeTab === 'education' && (
              <>
                <div className="form-section-header">
                  <h3 className="form-section-title">
                    <BuildingLibraryIcon className="form-section-icon" />
                    Education History
                  </h3>
                  <button 
                    type="button" 
                    className="form-add-button"
                    onClick={addEducation}
                  >
                    <PlusIcon className="form-add-icon" />
                    Add Education
                  </button>
                </div>

                {education.map((edu, index) => (
                  <motion.div 
                    key={edu.id}
                    className="form-item-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="form-item-header">
                      <h4 className="form-item-title">Education #{index + 1}</h4>
                      {education.length > 1 && (
                        <button
                          type="button"
                          className="form-remove-button"
                          onClick={() => removeEducation(index)}
                          title="Remove education"
                        >
                          <TrashIcon className="form-remove-icon" />
                        </button>
                      )}
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor={`institution-${index}`} className="form-label">
                          Institution *
                        </label>
                        <input
                          type="text"
                          id={`institution-${index}`}
                          value={edu.institution}
                          onChange={(e) => {
                            const newEducation = [...education];
                            newEducation[index].institution = e.target.value;
                            setEducation(newEducation);
                          }}
                          placeholder="University Name"
                          className="form-input"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor={`degree-${index}`} className="form-label">
                          Degree *
                        </label>
                        <input
                          type="text"
                          id={`degree-${index}`}
                          value={edu.degree}
                          onChange={(e) => {
                            const newEducation = [...education];
                            newEducation[index].degree = e.target.value;
                            setEducation(newEducation);
                          }}
                          placeholder="Bachelor of Science"
                          className="form-input"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor={`field-${index}`} className="form-label">
                          Field of Study *
                        </label>
                        <input
                          type="text"
                          id={`field-${index}`}
                          value={edu.fieldOfStudy}
                          onChange={(e) => {
                            const newEducation = [...education];
                            newEducation[index].fieldOfStudy = e.target.value;
                            setEducation(newEducation);
                          }}
                          placeholder="Computer Science"
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor={`startDate-${index}`} className="form-label">
                          Start Date
                        </label>
                        <input
                          type="month"
                          id={`startDate-${index}`}
                          value={edu.startDate}
                          onChange={(e) => {
                            const newEducation = [...education];
                            newEducation[index].startDate = e.target.value;
                            setEducation(newEducation);
                          }}
                          className="form-input"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor={`endDate-${index}`} className="form-label">
                          End Date
                        </label>
                        <input
                          type="month"
                          id={`endDate-${index}`}
                          value={edu.endDate}
                          onChange={(e) => {
                            const newEducation = [...education];
                            newEducation[index].endDate = e.target.value;
                            setEducation(newEducation);
                          }}
                          className="form-input"
                          disabled={edu.current}
                        />
                        <label className="form-checkbox-label">
                          <input
                            type="checkbox"
                            checked={edu.current}
                            onChange={(e) => {
                              const newEducation = [...education];
                              newEducation[index].current = e.target.checked;
                              setEducation(newEducation);
                            }}
                            className="form-checkbox"
                          />
                          Current Student
                        </label>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor={`description-${index}`} className="form-label">
                        Description
                      </label>
                      <textarea
                        id={`description-${index}`}
                        rows="3"
                        value={edu.description}
                        onChange={(e) => {
                          const newEducation = [...education];
                          newEducation[index].description = e.target.value;
                          setEducation(newEducation);
                        }}
                        placeholder="Relevant courses, achievements, activities..."
                        className="form-textarea"
                      />
                      <div className="form-help">Describe your educational achievements and activities</div>
                    </div>
                  </motion.div>
                ))}
              </>
            )}

            {activeTab === 'experience' && (
              <>
                <div className="form-section-header">
                  <h3 className="form-section-title">
                    <BriefcaseIcon className="form-section-icon" />
                    Work Experience
                  </h3>
                  <button 
                    type="button" 
                    className="form-add-button"
                    onClick={addExperience}
                  >
                    <PlusIcon className="form-add-icon" />
                    Add Experience
                  </button>
                </div>

                {experience.map((exp, index) => (
                  <motion.div 
                    key={exp.id}
                    className="form-item-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="form-item-header">
                      <h4 className="form-item-title">Experience #{index + 1}</h4>
                      {experience.length > 1 && (
                        <button
                          type="button"
                          className="form-remove-button"
                          onClick={() => removeExperience(index)}
                          title="Remove experience"
                        >
                          <TrashIcon className="form-remove-icon" />
                        </button>
                      )}
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor={`company-${index}`} className="form-label">
                          Company *
                        </label>
                        <input
                          type="text"
                          id={`company-${index}`}
                          value={exp.company}
                          onChange={(e) => {
                            const newExperience = [...experience];
                            newExperience[index].company = e.target.value;
                            setExperience(newExperience);
                          }}
                          placeholder="Company Name"
                          className="form-input"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor={`position-${index}`} className="form-label">
                          Position *
                        </label>
                        <input
                          type="text"
                          id={`position-${index}`}
                          value={exp.position}
                          onChange={(e) => {
                            const newExperience = [...experience];
                            newExperience[index].position = e.target.value;
                            setExperience(newExperience);
                          }}
                          placeholder="Job Title"
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor={`expStartDate-${index}`} className="form-label">
                          Start Date
                        </label>
                        <input
                          type="month"
                          id={`expStartDate-${index}`}
                          value={exp.startDate}
                          onChange={(e) => {
                            const newExperience = [...experience];
                            newExperience[index].startDate = e.target.value;
                            setExperience(newExperience);
                          }}
                          className="form-input"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor={`expEndDate-${index}`} className="form-label">
                          End Date
                        </label>
                        <input
                          type="month"
                          id={`expEndDate-${index}`}
                          value={exp.endDate}
                          onChange={(e) => {
                            const newExperience = [...experience];
                            newExperience[index].endDate = e.target.value;
                            setExperience(newExperience);
                          }}
                          className="form-input"
                          disabled={exp.current}
                        />
                        <label className="form-checkbox-label">
                          <input
                            type="checkbox"
                            checked={exp.current}
                            onChange={(e) => {
                              const newExperience = [...experience];
                              newExperience[index].current = e.target.checked;
                              setExperience(newExperience);
                            }}
                            className="form-checkbox"
                          />
                          Current Position
                        </label>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor={`expDescription-${index}`} className="form-label">
                        Description *
                      </label>
                      <textarea
                        id={`expDescription-${index}`}
                        rows="4"
                        value={exp.description}
                        onChange={(e) => {
                          const newExperience = [...experience];
                          newExperience[index].description = e.target.value;
                          setExperience(newExperience);
                        }}
                        placeholder="Describe your responsibilities and achievements..."
                        className="form-textarea"
                      />
                      <div className="form-help">Use bullet points to describe your achievements</div>
                    </div>
                  </motion.div>
                ))}
              </>
            )}

            {activeTab === 'skills' && (
              <>
                <h3 className="form-section-title">
                  <StarIcon className="form-section-icon" />
                  Skills & Expertise
                </h3>

                <div className="skills-container">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={index}
                      className="skill-tag"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      layout
                    >
                      {skill}
                      <button
                        type="button"
                        className="skill-remove"
                        onClick={() => removeSkill(index)}
                        title="Remove skill"
                      >
                        ×
                      </button>
                    </motion.div>
                  ))}
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="skill-field" className="form-label">
                      Field of Expertise
                    </label>
                    <select
                      id="skill-field"
                      value={skillField}
                      onChange={(e) => setSkillField(e.target.value)}
                      className="form-input"
                    >
                      <option value="">Select a field</option>
                      <option value="ai-ml">AI/ML</option>
                      <option value="web-dev">Web Development</option>
                      <option value="mobile">Mobile Development</option>
                      <option value="design">Design</option>
                      <option value="data">Data Science</option>
                      <option value="devops">DevOps</option>
                      <option value="marketing">Marketing</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="new-skill" className="form-label">
                      Add Custom Skill
                    </label>
                    <div className="skill-input-container">
                      <input
                        type="text"
                        id="new-skill"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={(e) => handleKeyPress(e, addSkill)}
                        placeholder="Enter a skill"
                        className="form-input"
                      />
                      <button
                        type="button"
                        className="skill-add-button"
                        onClick={addSkill}
                        disabled={!newSkill.trim()}
                      >
                        <PlusIcon className="skill-add-icon" />
                      </button>
                    </div>
                  </div>
                </div>

                {skillField && (
                  <SkillSuggestions 
                    field={skillField} 
                    onSelectSkill={handleSelectSuggestedSkill}
                  />
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="builder-actions">
        <div className="builder-actions-left">
          <span className="builder-progress-text">Progress: {progress}%</span>
        </div>
        
        <div className="builder-actions-right">
          <button 
            className="builder-button builder-button-secondary"
            onClick={() => setCurrentView('dashboard')}
          >
            Cancel
          </button>
          
          <button 
            className="builder-button builder-button-download"
            onClick={handleDownload}
            disabled={progress < 50}
            title={progress < 50 ? 'Complete at least 50% to download' : 'Download PDF'}
          >
            <DocumentArrowDownIcon className="builder-button-icon" />
            Download PDF
          </button>
          
          <button 
            className="builder-button builder-button-primary"
            onClick={handleSave}
          >
            <DocumentTextIcon className="builder-button-icon" />
            {editingResume ? 'Update Resume' : 'Save Resume'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default ResumeBuilder;