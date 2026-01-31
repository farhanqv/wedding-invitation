import React from 'react'
import { usePageHeader } from '../../hooks/usePageHeader';
import ButtonSecondary from '../../components/buttons/ButtonSecondary';
import ButtonPrimary from '../../components/buttons/ButtonPrimary';
import BackButton from '../../components/buttons/BackButton';
import { useParams } from 'react-router-dom';
import { useInvitation } from '../../hooks/useInvitations';
import { useNavigate } from 'react-router-dom';

const InvitationEditPage = () => {
    const { id } = useParams()
    const { data: invitation, isLoading, error } = useInvitation(id)
    const navigate = useNavigate()


    usePageHeader("Edit Invitation")

    // Loading state
    if (isLoading) return <p>Loading invitation...</p>

    // Error state
    if (error) return <p>Error loading invitation: {error.message}</p>

    // No invitation found
    if (!invitation) return <p>No invitation found</p>

  return (
    <div className='space-y-4 2xl:px-64'>
        <BackButton />
        <div className='mx-auto max-w-200'>
          <div className='bg-[#C2185B] text-white rounded-t-lg space-y-2 p-2'>
            <div className='flex justify-between items-center w-full'>
            <p className='font-semibold'>{invitation.settings?.invitationTitle || "Untitled Wedding"}</p>
            <button>Active</button>
            </div>
            <p>website link: {invitation.website}</p>
            <div className='flex justify-between items-center w-full'>
            <p>jumlah tamu</p>
            <p>akan hadir</p>
            <p>ucapan</p>
            </div>
            <ButtonSecondary className='w-full'>Tambah Pengelola</ButtonSecondary>
         </div>

         <div className="bg-white rounded-b-lg p-4 grid grid-cols-3 gap-4">
            <ButtonPrimary onClick={() => navigate(`/invitation/${invitation.invitation_id}/couple-info`)}>Pengantin</ButtonPrimary>
            <ButtonPrimary>Tema</ButtonPrimary>
            <ButtonPrimary onClick={() => navigate(`/invitation/${invitation.invitation_id}/schedules`)}>Acara</ButtonPrimary>
            <ButtonPrimary onClick={() => navigate(`/invitation/${invitation.invitation_id}/gallery`)}>Galeri</ButtonPrimary>
            <ButtonPrimary>Musik</ButtonPrimary>
            <ButtonPrimary>Ucapan</ButtonPrimary>
            <ButtonPrimary>Kado</ButtonPrimary>
            <ButtonPrimary>RSVP</ButtonPrimary>
            <ButtonPrimary>Streaming</ButtonPrimary>
            <ButtonPrimary>Kisah Cinta</ButtonPrimary>
            <ButtonPrimary>Story IG</ButtonPrimary>
            <ButtonPrimary>Quote</ButtonPrimary>
            <ButtonPrimary>Setting</ButtonPrimary>
            <ButtonPrimary>Buku Tamu</ButtonPrimary>
            <ButtonPrimary>Kirim</ButtonPrimary>
          </div>
        </div>
        
    </div>
  )
}

export default InvitationEditPage
