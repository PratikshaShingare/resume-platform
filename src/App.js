import React, { useState, useEffect } from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ResumeProvider, useResume } from './contexts/ResumeContext';
import Header from './components/Common/Header';
import Footer from './components/Common/Footer';
import Notification from './components/Common/Notification';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Dashboard from './components/Dashboard/Dashboard';
import ResumeBuilder from './components/ResumeBuilder/ResumeBuilder';
import Templates from './components/Templates/Templates';
import Pricing from './components/Pricing/Pricing';
import Home from './components/Home/Home';
import Contact from './components/Contact/Contact';
import Payment from './components/Payment/Payment';
import LoadingSpinner from './components/Common/LoadingSpinner';

function AppContent() {
  const [currentView, setCurrentView] = useState('home');
  const [notification, setNotification] = useState({ show: false, message: '', error: false, duration: 3000 });
  const [isLoading, setIsLoading] = useState(false);
  const [editingResume, setEditingResume] = useState(null);
  const { user, login, register, logout, isLoading: authLoading } = useAuth();
  const { resumes, addResume, updateResume, deleteResume, isLoading: resumeLoading } = useResume();
  const { isDark, toggleTheme } = useTheme();

  const showNotification = (message, isError = false, duration = 3000) => {
    setNotification({ show: true, message, error: isError, duration });
    setTimeout(() => setNotification({ show: false, message: '', error: false, duration: 3000 }), duration);
  };

  const handleLogin = async (email, password, rememberMe = false) => {
    setIsLoading(true);
    try {
      await login(email, password, rememberMe);
      setCurrentView('dashboard');
      showNotification('Login successful! Welcome back!');
    } catch (error) {
      showNotification(error.message || 'Login failed. Please try again.', true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (email, password, confirmPassword, firstName, lastName) => {
    if (password !== confirmPassword) {
      showNotification('Passwords do not match', true);
      return;
    }

    setIsLoading(true);
    try {
      await register(email, password, firstName, lastName);
      setCurrentView('dashboard');
      showNotification('Registration successful! Welcome to ResumeBuilder Pro!');
    } catch (error) {
      showNotification(error.message || 'Registration failed. Please try again.', true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    showNotification(`Redirecting to ${provider} authentication...`);
    setTimeout(() => {
      showNotification(`${provider} authentication would be implemented in production`);
    }, 1500);
  };

  const handleLogout = () => {
    logout();
    setCurrentView('home');
    showNotification('Logged out successfully');
  };

  const handleSaveResume = (resumeData) => {
    if (resumeData.id) {
      updateResume(resumeData);
      showNotification('Resume updated successfully!');
    } else {
      addResume(resumeData);
      showNotification('Resume created successfully!');
    }
    setCurrentView('dashboard');
  };

  const handleDeleteResume = (resumeId) => {
    deleteResume(resumeId);
    showNotification('Resume deleted successfully');
  };

  const handleEditResume = (resumeId) => {
    const resume = resumes.find(r => r.id === resumeId);
    setEditingResume(resume);
    setCurrentView('builder');
  };

  const handleDownloadResume = (resumeId, format = 'pdf') => {
    const resume = resumes.find(r => r.id === resumeId);
    if (resume) {
      showNotification(`Preparing ${format.toUpperCase()} download for: ${resume.title}`);
      setTimeout(() => {
        showNotification(`Download complete! ${resume.title}.${format}`, false, 2000);
      }, 1500);
    }
  };

  const handleUseTemplate = (templateId) => {
    if (!user) {
      showNotification('Please log in to use templates', true);
      setCurrentView('login');
      return;
    }
    
    setEditingResume({
      title: `Resume from Template ${templateId}`,
      templateId: templateId
    });
    setCurrentView('builder');
  };

  const handlePurchasePlan = (planName) => {
    if (planName === 'Pro') {
      setCurrentView('payment');
    } else if (planName === 'Enterprise') {
      setCurrentView('contact');
    }
  };

  const handleForgotPassword = () => {
    setCurrentView('contact');
  };

  const isAuthPage = currentView === 'login' || currentView === 'register';
  const isHomePage = currentView === 'home';

  if (authLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="app">
      {!isAuthPage && (
        <Header 
          user={user} 
          onLogout={handleLogout} 
          setCurrentView={setCurrentView} 
          currentView={currentView}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />
      )}
      
      <main className={isAuthPage || isHomePage ? '' : 'container'}>
        {isLoading && <LoadingSpinner overlay />}
        
        {currentView === 'home' && (
          <Home setCurrentView={setCurrentView} user={user} />
        )}
        
        {currentView === 'login' && (
          <Login 
            onLogin={handleLogin} 
            setCurrentView={setCurrentView}
            onSocialLogin={handleSocialLogin}
            onForgotPassword={handleForgotPassword}
          />
        )}
        
        {currentView === 'register' && (
          <Register 
            onRegister={handleRegister} 
            setCurrentView={setCurrentView}
            onSocialLogin={handleSocialLogin}
          />
        )}
        
        {currentView === 'dashboard' && user && (
          <Dashboard 
            resumes={resumes} 
            setCurrentView={setCurrentView}
            onEditResume={handleEditResume}
            onDeleteResume={handleDeleteResume}
            onDownloadResume={handleDownloadResume}
          />
        )}
        
        {currentView === 'builder' && user && (
          <ResumeBuilder 
            setCurrentView={setCurrentView}
            onSaveResume={handleSaveResume}
            editingResume={editingResume}
          />
        )}
        
        {currentView === 'templates' && (
          <Templates 
            setCurrentView={setCurrentView} 
            onUseTemplate={handleUseTemplate}
            user={user}
          />
        )}
        
        {currentView === 'pricing' && (
          <Pricing 
            setCurrentView={setCurrentView} 
            user={user}
            onSelectPlan={handlePurchasePlan}
          />
        )}
        
        {currentView === 'contact' && (
          <Contact 
            setCurrentView={setCurrentView}
            user={user}
          />
        )}
        
        {currentView === 'payment' && (
          <Payment 
            setCurrentView={setCurrentView}
            user={user}
          />
        )}
      </main>

      {!isAuthPage && <Footer />}
      
      <Notification 
        notification={notification} 
        onClose={() => setNotification({ ...notification, show: false })}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ResumeProvider>
          <AppContent />
        </ResumeProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;