// src/api/publicApi.js
// Public API endpoints (no authentication required)

import apiClient from './apiClient';

/**
 * Get public invitation by ID (for template previews)
 * No authentication required
 */
export const getPublicInvitation = async (id) => {
  const response = await apiClient.get(`/api/public/invitations/${id}`);
  return response.data || response;
};

/**
 * Get all published templates
 */
export const getTemplates = async () => {
  const response = await apiClient.get('/api/public/invitations/templates/all');
  return response.data || response;
};

/**
 * Add a wish to an invitation (public, no auth)
 */
export const addWish = async (invitationId, wishData) => {
  const response = await apiClient.post(`/api/public/invitations/${invitationId}/wishes`, wishData);
  return response.data || response;
};