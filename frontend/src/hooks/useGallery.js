import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getGallery,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
  getGalleryItemById,
} from '../api/galleryApi';

export const useGalleryList = (invitationId) => {
  return useQuery({
    queryKey: ['gallery', invitationId],
    queryFn: async () => {
      const data = await getGallery(invitationId);
      return data ?? [];
    },
    enabled: !!invitationId,
    staleTime: 1000 * 60 * 5,
  });
};

export const useGalleryItem = (invitationId, galleryId) => {
  return useQuery({
    queryKey: ['galleryItem', invitationId, galleryId],
    queryFn: async () => {
      const data = await getGalleryItemById(invitationId, galleryId);
      return data ?? null;
    },
    enabled: !!invitationId && !!galleryId, // FIX: was using undefined 'id'
    staleTime: 1000 * 60 * 5,
  });
};

export const useCreateGallery = (invitationId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => createGalleryItem(invitationId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gallery', invitationId] });
    },
  });
};

export const useUpdateGallery = (invitationId) => { // FIX: Added invitationId param
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ galleryId, data }) => updateGalleryItem(invitationId, galleryId, data),
    onSuccess: (_, { galleryId }) => {
      queryClient.invalidateQueries({ queryKey: ['gallery', invitationId] });
      queryClient.invalidateQueries({ queryKey: ['galleryItem', invitationId, galleryId] });
    },
  });
};

export const useDeleteGallery = (invitationId) => { // FIX: Added invitationId param
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (galleryId) => deleteGalleryItem(invitationId, galleryId),
    onSuccess: (_, galleryId) => {
      queryClient.invalidateQueries({ queryKey: ['gallery', invitationId] });
      queryClient.removeQueries({ queryKey: ['galleryItem', invitationId, galleryId] });
    },
  });
};