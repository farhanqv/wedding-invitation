// src/api/invitationsApi.js

import apiClient from './apiClient';

export const getInvitations = async () => {
  const response = await apiClient.get('/api/invitations');
  // Backend returns { success: true, data: [...] } or just [...]
  return response.data || response;
};

export const getInvitationById = async (id) => {
  const response = await apiClient.get(`/api/invitations/${id}`);
  return response.data || response;
};

export const createInvitation = async (data) => {
  const response = await apiClient.post('/api/invitations', data);
  return response.data || response;
};

export const updateInvitation = async (id, data) => {
  const response = await apiClient.put(`/api/invitations/${id}`, data);
  return response.data || response;
};

export const deleteInvitation = async (id) => {
  return await apiClient.delete(`/api/invitations/${id}`);
};

// Specialized update endpoints
export const updateCoupleInfo = async (id, data) => {
  const response = await apiClient.patch(`/api/invitations/${id}/couple`, data);
  return response.data || response;
};

export const updateTheme = async (id, theme) => {
  const response = await apiClient.patch(`/api/invitations/${id}/theme`, { theme });
  return response.data || response;
};

export const updateSettings = async (id, settings) => {
  const response = await apiClient.patch(`/api/invitations/${id}/settings`, { settings });
  return response.data || response;
};

export const updateMusic = async (id, music_id) => {
  const response = await apiClient.patch(`/api/invitations/${id}/music`, { music_id });
  return response.data || response;
};