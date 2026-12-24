import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('teapass_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('teapass_token') || null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      const authData = res.data;
      const userData = {
        id: authData.id,
        email: authData.email,
        fullName: authData.fullName,
        phone: authData.phone,
        role: authData.role,
      };

      localStorage.setItem('teapass_token', authData.token);
      localStorage.setItem('teapass_user', JSON.stringify(userData));

      setToken(authData.token);
      setUser(userData);
      showToast(`Welcome back, ${userData.fullName}!`, 'success');
      return userData;
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid email or password.';
      showToast(msg, 'error');
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/register', formData);
      const authData = res.data;
      const userData = {
        id: authData.id,
        email: authData.email,
        fullName: authData.fullName,
        phone: authData.phone,
        role: authData.role,
      };

      localStorage.setItem('teapass_token', authData.token);
      localStorage.setItem('teapass_user', JSON.stringify(userData));

      setToken(authData.token);
      setUser(userData);
      showToast('Registration successful! Welcome to TeaPass.', 'success');
      return userData;
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      showToast(msg, 'error');
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('teapass_token');
    localStorage.removeItem('teapass_user');
    setUser(null);
    setToken(null);
    showToast('You have been logged out.', 'info');
  };

  // Quick switcher for instant demo testing
  const quickLogin = async (email, password) => {
    return await login(email, password);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role: user?.role || null,
        isAuthenticated: !!token && !!user,
        loading,
        login,
        register,
        logout,
        quickLogin,
        toast,
        showToast,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
