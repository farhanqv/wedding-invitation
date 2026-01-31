import apiClient from './apiClient';

const getEndpoint = (invitationId, galleryId = '') => {
  const base = `/api/invitations/${invitationId}/gallery`;
  return galleryId ? `${base}/${galleryId}` : base;
};

export const getGallery = async (invitationId) => {
  const response = await apiClient.get(getEndpoint(invitationId));
  return response.data || response;
};

export const getGalleryItemById = async (invitationId, galleryId) => {
  const response = await apiClient.get(getEndpoint(invitationId, galleryId));
  return response.data || response;
};

export const createGalleryItem = async (invitationId, data) => {
  const response = await apiClient.post(getEndpoint(invitationId), data);
  return response.data || response;
};

export const updateGalleryItem = async (invitationId, galleryId, data) => {
  const response = await apiClient.put(getEndpoint(invitationId, galleryId), data);
  return response.data || response;
};

export const deleteGalleryItem = async (invitationId, galleryId) => {
  return await apiClient.delete(getEndpoint(invitationId, galleryId));
};