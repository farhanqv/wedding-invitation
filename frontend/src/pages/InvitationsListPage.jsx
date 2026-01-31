import React from 'react'
import { useInvitationsList } from '../hooks/useInvitations'
import InvitationCard from '../components/InvitationCard'
import { usePageHeader } from '../hooks/usePageHeader'
import { useNavigate } from 'react-router-dom'

const InvitationsListPage = () => {
  const { data: invitations = [], isLoading, error } = useInvitationsList()
  const navigate = useNavigate()

  usePageHeader('Your Invitations')

  return (
    <div className="space-y-6 max-w-400 mx-auto">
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
  )
}

export default InvitationsListPage
