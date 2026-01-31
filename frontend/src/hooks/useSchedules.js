import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getSchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule,
  getScheduleById,
} from '../api/eventSchedulesApi';

export const useSchedulesList = (invitationId) => {
  return useQuery({
    queryKey: ['schedules', invitationId],
    queryFn: async () => {
      const data = await getSchedules(invitationId);
      return data ?? [];
    },
    enabled: !!invitationId,
    staleTime: 1000 * 60 * 5,
  });
};

export const useSchedule = (invitationId, scheduleId) => {
  return useQuery({
    queryKey: ['schedule', invitationId, scheduleId],
    queryFn: async () => {
      const data = await getScheduleById(invitationId, scheduleId);
      return data ?? null;
    },
    enabled: !!invitationId && !!scheduleId, // FIX: was using undefined 'id'
    staleTime: 1000 * 60 * 5,
  });
};

export const useCreateSchedule = (invitationId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => createSchedule(invitationId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedules', invitationId] });
    },
  });
};

export const useUpdateSchedule = (invitationId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ scheduleId, data }) => updateSchedule(invitationId, scheduleId, data),
    onSuccess: (_, { scheduleId }) => {
      queryClient.invalidateQueries({ queryKey: ['schedules', invitationId] });
      queryClient.invalidateQueries({ queryKey: ['schedule', invitationId, scheduleId] });
    },
  });
};

export const useDeleteSchedule = (invitationId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (scheduleId) => deleteSchedule(invitationId, scheduleId),
    onSuccess: (_, scheduleId) => {
      queryClient.invalidateQueries({ queryKey: ['schedules', invitationId] });
      queryClient.removeQueries({ queryKey: ['schedule', invitationId, scheduleId] });
    },
  });
};