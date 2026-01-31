import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useInvitation, useUpdateCoupleInfo } from '../../../hooks/useInvitations';
import { usePageHeader } from '../../../hooks/usePageHeader';
import BackButton from '../../../components/buttons/BackButton';
import ButtonPrimary from '../../../components/buttons/ButtonPrimary';
import Toast from '../../../components/Toast';

const CoupleInfoForm = () => {
  const { id } = useParams();
  usePageHeader('Edit Invitation - Couple Info');
  
  const { data: invitation, isPending: isLoading, error } = useInvitation(id); // FIX: v5 syntax
  const updateCoupleInfo = useUpdateCoupleInfo();

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      bride_name: '', bride_subtitle: '', bride_instagram: '', bride_facebook: '', bride_twitter: '', bride_youtube: '',
      groom_name: '', groom_subtitle: '', groom_instagram: '', groom_facebook: '', groom_twitter: '', groom_youtube: '',
    }
  });

  const [toast, setToast] = useState(null);

  // Populate default values once invitation is loaded
  useEffect(() => {
    if (invitation) {
      reset({
        bride_name: invitation.bride_name || '',
        bride_subtitle: invitation.bride_subtitle || '',
        bride_instagram: invitation.bride_instagram || '',
        bride_facebook: invitation.bride_facebook || '',
        bride_twitter: invitation.bride_twitter || '',
        bride_youtube: invitation.bride_youtube || '',

        groom_name: invitation.groom_name || '',
        groom_subtitle: invitation.groom_subtitle || '',
        groom_instagram: invitation.groom_instagram || '',
        groom_facebook: invitation.groom_facebook || '',
        groom_twitter: invitation.groom_twitter || '',
        groom_youtube: invitation.groom_youtube || '',
      });
    }
  }, [invitation, reset]);

  const onSubmit = async (data) => {
    try {
      await updateCoupleInfo.mutateAsync({ id, ...data }); // FIX: Use specialized hook
      setToast({ message: 'Couple info saved successfully!', type: 'success' });
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to save couple info', type: 'error' });
    }
  };

  const renderCoupleFields = (role, label) => (
    <div className="space-y-4 p-4 rounded-md bg-white flex-1">
      <h3 className="font-semibold text-lg">{label}</h3>
      {['name', 'subtitle', 'instagram', 'facebook', 'twitter', 'youtube'].map(
        (field) => {
          const fieldName = `${role}_${field}`;
          return (
            <div key={field} className="flex flex-col">
              <label className="mb-1 text-sm font-medium text-gray-700">
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type="text"
                {...register(fieldName)}
                className="w-full p-2 rounded bg-gray-100 focus:ring-2 focus:ring-pink-400 focus:outline-none"
              />
            </div>
          );
        }
      )}
    </div>
  );

  if (isLoading) return <p>Loading invitation data...</p>;
  if (error) return <p>Error loading invitation: {error.message}</p>;

  return (
    <div className='space-y-4 [@media(min-width:1920px)]:px-64'>
      <BackButton />
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className='flex flex-col md:flex-row gap-4'>
          {renderCoupleFields('bride', 'Bride')}
          {renderCoupleFields('groom', 'Groom')}
        </div>
        <div className='flex justify-center bg-white p-4'>
          <ButtonPrimary 
            type="submit"
            disabled={updateCoupleInfo.isPending}
          >
            {updateCoupleInfo.isPending ? 'Saving...' : 'Save'}
          </ButtonPrimary>
        </div>
      </form>
    </div>
  );
};

export default CoupleInfoForm;