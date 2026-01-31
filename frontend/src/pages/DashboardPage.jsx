import React from 'react'
import { useInvitationsList } from '../hooks/useInvitations'
import { usePageHeader } from '../hooks/usePageHeader'
import InvitationCard from '..//components/InvitationCard'
import ButtonPrimary from '../components/buttons/ButtonPrimary'
import { HiChevronDoubleRight } from "react-icons/hi2";
import { BsEnvelopePaperHeart } from "react-icons/bs";
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const DashboardPage = () => {
    const quota = 0
    const { data: invitations = [], isLoading, error } = useInvitationsList()

    const navigate = useNavigate()

    usePageHeader("Dashboard")

  return (
    <div className='max-w-400 mx-auto'>
      <div className='bg-white rounded-lg mx-auto space-y-4 p-8'>
        <div className='flex gap-4 font-semibold'>
          <div className='flex-1 rounded-md p-4 bg-[#fde2ea] text-[#AD1457]'>
            <p>Quota: </p>{quota}
          </div>
          <div className='flex-1 rounded-md p-4 bg-[#fde2ea] text-[#AD1457]'>
            <p>Invitations: </p>{invitations.length}
          </div>
        </div>
          <ButtonPrimary className='w-full text-left flex gap-4 p-4'>
            <div>
              <BsEnvelopePaperHeart className='text-4xl lg:text-5xl font-normal' />
            </div>
            <div>
              <div className='text-md lg:text-xl' >
              Create New Invitation
              </div>
              <div className='font-normal text-xs lg:text-sm'>
                Create another invitation for your family and friends
              </div>
            </div> 
            </ButtonPrimary>
      </div>
      <div className='flex justify-between items-center pt-4 pb-2'>
        <div>
          <p className='font-semibold lg:text-xl'>Your Invitations</p>
          <p className='text-gray-500 text-sm lg:text-base'>Invitations you’ve created</p>
        </div>
        <Link to="/invitation" className='flex text-[#C2185B] hover:text-[#E91E63] gap-1 items-center text-sm lg:text-base'>
          View All
          <HiChevronDoubleRight className='mb-0.5'/>
        </Link>
      </div>
      <div className="space-y-6">
        {isLoading && <p>Loading invitations...</p>}
        {error && <p>Error loading invitations: {error.message}</p>}
        {!isLoading && !error && invitations.map((invitation, index) => (
          <InvitationCard
            key={index}
            title={invitation.title}
            date={invitation.date}
            website={invitation.website}
            onManage={() => navigate(`/invitation/${invitation.id}`)}
          />
        ))}
      </div>
    </div>
  )
}

export default DashboardPage
