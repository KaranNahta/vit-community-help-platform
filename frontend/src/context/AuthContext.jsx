import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { isDemoMode } from '../data/mockData';
import { demoApi, createDemoError } from '../services/demoApi';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
      // Set default authorization header
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    setLoading(false);
  }, []);

  const login = async (vitEmail, password) => {
    try {
      let response;
      
      if (isDemoMode()) {
        response = await demoApi.login({ vitEmail, password });
      } else {
        response = await axios.post('/api/auth/login', {
          vitEmail,
          password
        });
      }

      const { token, user: userData } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      setUser(userData);
      if (!isDemoMode()) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      }
      
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || error.message || 'Login failed' 
      };
    }
  };

  const register = async (fullName, vitEmail, password) => {
    try {
      let response;
      
      if (isDemoMode()) {
        response = await demoApi.register({ fullName, vitEmail, password });
      } else {
        response = await axios.post('/api/auth/register', {
          fullName,
          vitEmail,
          password
        });
      }

      const { token, user: userData } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      setUser(userData);
      if (!isDemoMode()) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      }
      
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || error.message || 'Registration failed' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};