// src/hooks/useInvitations.js

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getInvitations,
  createInvitation,
  updateInvitation,
  deleteInvitation,
  getInvitationById,
  updateCoupleInfo,
} from '../api/invitationsApi';

export const useInvitationsList = () => {
  return useQuery({
    queryKey: ['invitations'],
    queryFn: async () => {
      const response = await getInvitations();
      
      // Handle different response formats
      const data = response.data || response;
      
      // Ensure data is an array
      if (!Array.isArray(data)) {
        console.error('Invalid invitations data:', data);
        return [];
      }

      // Transform data for UI
      return data.map((invitation, i) => ({
        id: invitation.invitation_id,
        title: invitation.settings?.invitationTitle || 
               `${invitation.bride_name || 'Bride'} & ${invitation.groom_name || 'Groom'}` ||
               `Wedding #${i + 1}`,
        date: invitation.created_at 
          ? new Date(invitation.created_at).toLocaleDateString()
          : 'No date set',
        website: `/invitation/${invitation.invitation_id}/preview`,
      }));
    },
    staleTime: 1000 * 60 * 5,
  });
};

export const useInvitation = (id) => {
  return useQuery({
    queryKey: ['invitation', id],
    queryFn: async () => {
      const response = await getInvitationById(id);
      const data = response.data || response;
      
      if (!data) {
        throw new Error(`Invitation with id ${id} not found`);
      }
      
      return data;
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
};

export const useCreateInvitation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createInvitation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invitations'] });
    },
  });
};

export const useUpdateInvitation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => updateInvitation(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['invitations'] });
      queryClient.invalidateQueries({ queryKey: ['invitation', variables.id] });
    },
  });
};

export const useUpdateCoupleInfo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => updateCoupleInfo(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['invitations'] });
      queryClient.invalidateQueries({ queryKey: ['invitation', variables.id] });
    },
  });
};

export const useDeleteInvitation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => deleteInvitation(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['invitations'] });
      queryClient.removeQueries({ queryKey: ['invitation', id] });
    },
  });
};