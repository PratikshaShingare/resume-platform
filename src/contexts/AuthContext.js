import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within a AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedSession = localStorage.getItem('session');
    
    if (savedUser && savedSession) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('session');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password, rememberMe = false) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          const userData = { 
            email, 
            firstName: 'John', 
            lastName: 'Doe',
            id: Date.now()
          };
          setUser(userData);
          
          if (rememberMe) {
            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('session', 'active');
          }
          resolve(userData);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  };

  const register = async (email, password, firstName, lastName) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password && firstName && lastName) {
          const userData = { 
            email, 
            firstName, 
            lastName,
            id: Date.now()
          };
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
          localStorage.setItem('session', 'active');
          resolve(userData);
        } else {
          reject(new Error('Please fill all fields'));
        }
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('session');
  };

  const value = {
    user,
    isLoading,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};