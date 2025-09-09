import React, { createContext, useContext, useState, useEffect } from 'react';

const ResumeContext = createContext();

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};

export const ResumeProvider = ({ children }) => {
  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedResumes = localStorage.getItem('resumes');
    if (savedResumes) {
      try {
        setResumes(JSON.parse(savedResumes));
      } catch (error) {
        console.error('Error parsing resumes data:', error);
        localStorage.removeItem('resumes');
      }
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem('resumes', JSON.stringify(resumes));
  }, [resumes]);

  const addResume = (resumeData) => {
    const newResume = {
      ...resumeData,
      id: resumeData.id || Date.now(),
      lastModified: new Date().toISOString(),
      version: resumeData.version || 1
    };
    setResumes(prev => [...prev, newResume]);
    return newResume;
  };

  const updateResume = (resumeData) => {
    setResumes(prev => prev.map(resume => 
      resume.id === resumeData.id 
        ? { ...resumeData, lastModified: new Date().toISOString() }
        : resume
    ));
  };

  const deleteResume = (resumeId) => {
    setResumes(prev => prev.filter(resume => resume.id !== resumeId));
  };

  const getResume = (resumeId) => {
    return resumes.find(resume => resume.id === resumeId);
  };

  const value = {
    resumes,
    isLoading,
    addResume,
    updateResume,
    deleteResume,
    getResume
  };

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
};