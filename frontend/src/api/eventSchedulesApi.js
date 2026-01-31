import apiClient from './apiClient';

const getEndpoint = (invitationId, scheduleId = '') => {
  const base = `/api/invitations/${invitationId}/schedules`;
  return scheduleId ? `${base}/${scheduleId}` : base;
};

export const getSchedules = async (invitationId) => {
  const response = await apiClient.get(getEndpoint(invitationId));
  return response.data || response;
};

export const getScheduleById = async (invitationId, scheduleId) => {
  const response = await apiClient.get(getEndpoint(invitationId, scheduleId));
  return response.data || response;
};

export const createSchedule = async (invitationId, data) => {
  const response = await apiClient.post(getEndpoint(invitationId), data);
  return response.data || response;
};

export const updateSchedule = async (invitationId, scheduleId, data) => {
  const response = await apiClient.put(getEndpoint(invitationId, scheduleId), data);
  return response.data || response;
};

export const deleteSchedule = async (invitationId, scheduleId) => {
  return await apiClient.delete(getEndpoint(invitationId, scheduleId));
};