// src/api/authApi.js

import apiClient from './apiClient';

export const register = async (userData) => {
  const response = await apiClient.post('/api/auth/register', {
    user: userData.username,
    pwd: userData.password,
    email: userData.email,
  });
  return response.data || response;
};

export const login = async (credentials) => {
  const response = await apiClient.post('/api/auth/login', {
    user: credentials.username,
    pwd: credentials.password,
  });
  
  // Save tokens to localStorage
  if (response.data?.accessToken) {
    apiClient.setAuthToken(response.data.accessToken);
    localStorage.setItem('refreshToken', response.data.refreshToken);
  }
  
  return response.data || response;
};

export const refreshToken = async () => {
  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) {
    throw new Error('No refresh token available');
  }

  const response = await apiClient.post('/api/auth/refresh', { refreshToken });
  
  // Update access token
  if (response.data?.accessToken) {
    apiClient.setAuthToken(response.data.accessToken);
  }
  
  return response.data || response;
};

export const logout = () => {
  apiClient.clearAuthToken();
};