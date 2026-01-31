import React from 'react'
import { usePageHeader } from '../../../hooks/usePageHeader';
import BackButton from '../../../components/buttons/BackButton';
import { useSchedulesList } from '../../../hooks/useSchedules';
import { useParams } from 'react-router-dom';
import ButtonPrimary from '../../../components/buttons/ButtonPrimary';
import ButtonSecondary from '../../../components/buttons/ButtonSecondary';
import ButtonDanger from '../../../components/buttons/ButtonDanger';
import { useState } from 'react';
import ScheduleFormModal from '../../../components/ScheduleFormModal';
import Toast from '../../../components/Toast';
import { useDeleteSchedule } from '../../../hooks/useSchedules';

const EventSchedule = () => {
  const { id: invitationId } = useParams()
  usePageHeader("Edit Invitation - Event Schedules")

  const { data: schedules, isLoading, error } = useSchedulesList(invitationId)

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [toast, setToast] = useState(null);

  const deleteMutation = useDeleteSchedule(invitationId);

  const handleDelete = async (scheduleId) => {
    const confirmed = window.confirm("Are you sure you want to delete this schedule?");
    if (!confirmed) return;

    try {
      await deleteMutation.mutateAsync(scheduleId);
      setToast({ message: "Schedule deleted successfully!", type: "success" });
    } catch (err) {
      setToast({ message: "Failed to delete schedule", type: "error" });
    }
  };

  if (isLoading) return <p>Loading schedules data...</p>
  if (error) return <p>Error loading schedules: {error.message}</p>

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
      <div className='space-y-4 p-4 rounded-md bg-white flex-1'>
        {schedules && schedules.length > 0 ? (
          <ul>
            {schedules.map((schedule) => (
              <li key={schedule.event_id} className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-semibold">{schedule.event_name}</h3>
                  <p className="text-gray-600">
                    {new Date(schedule.event_date).toLocaleDateString()}
                  </p>
                  <p className="text-gray-600">
                    {schedule.start_time} - {schedule.end_time}
                  </p>
                  <p className="mt-2">{schedule.location}</p>
                  <p className="mt-2">{schedule.address}</p>
                </div>

                <div className="flex gap-2">
                  <ButtonSecondary
                    onClick={() => {
                      setSelectedSchedule(schedule);
                      setIsEditOpen(true);
                    }}
                  >
                    Edit Schedule
                  </ButtonSecondary>

                  <ButtonDanger onClick={() => handleDelete(schedule.event_id)}>
                    Delete Schedule
                  </ButtonDanger>
                </div>
              </li>
            ))}
          </ul>

        ) : (
          <p>No schedules found.</p>
        )}
        <ButtonPrimary onClick={() => setIsCreateOpen(true)}>
          Add New Schedule
        </ButtonPrimary>
      </div>
      {/* Create modal */}
      <ScheduleFormModal
        invitationId={invitationId}
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        mode="create"
        setToast={setToast}
      />

      {/* Edit modal */}
      <ScheduleFormModal
        invitationId={invitationId}
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        mode="edit"
        schedule={selectedSchedule}
        setToast={setToast}
      />
    </div>
  )
}

export default EventSchedule