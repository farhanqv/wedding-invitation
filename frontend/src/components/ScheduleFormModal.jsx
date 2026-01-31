import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useCreateSchedule, useUpdateSchedule } from '../hooks/useSchedules';

const ScheduleFormModal = ({ 
  invitationId, 
  isOpen, 
  onClose, 
  mode = 'create', 
  schedule,
  setToast 
}) => {
  const createMutation = useCreateSchedule(invitationId);
  const updateMutation = useUpdateSchedule(invitationId);

  const { register, handleSubmit, reset } = useForm();

  // Prefill form when editing
  useEffect(() => {
    if (mode === 'edit' && schedule) {
      reset({
        event_name: schedule.event_name,
        event_date: schedule.event_date?.split('T')[0] || '',
        start_time: schedule.start_time,
        end_time: schedule.end_time,
        location: schedule.location,
        address: schedule.address,
      });
    } else {
      reset({
        event_name: '',
        event_date: '',
        start_time: '',
        end_time: '',
        location: '',
        address: '',
      });
    }
  }, [mode, schedule, reset]);

  const onSubmit = async (data) => {
    try {
      if (mode === 'create') {
        await createMutation.mutateAsync(data);
        setToast({ message: 'Event Schedule created successfully!', type: 'success' });
      } else if (mode === 'edit' && schedule) {
        await updateMutation.mutateAsync({ 
          scheduleId: schedule.event_id, 
          data,
        });
        setToast({ message: 'Event Schedule updated successfully!', type: 'success' });
      }
      onClose();
    } catch (error) {
      setToast({ message: error.message || 'Operation failed', type: 'error' });
    }
  };

  if (!isOpen) return null;

  const isPending = createMutation.isPending || updateMutation.isPending; // FIX: v5 syntax

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center z-50 
        transition-opacity duration-300
        ${isOpen ? 'opacity-100 bg-black/50' : 'opacity-0 pointer-events-none'}`}
    >
      <div
        className={`bg-white p-6 rounded-lg shadow-lg w-96 transform transition-all duration-300
          ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}`}
      >
        <h2 className="text-lg font-bold mb-4">
          {mode === 'create' ? 'Add New Schedule' : 'Edit Schedule'}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <input 
            {...register('event_name', { required: true })}
            placeholder="Event Name"
            className="w-full border px-3 py-2 rounded"
          />
          <input 
            {...register('event_date', { required: true })}
            type="date"
            className="w-full border px-3 py-2 rounded"
          />
          <div className="flex gap-2">
            <input 
              {...register('start_time', { required: true })}
              type="time"
              className="flex-1 border px-3 py-2 rounded"
            />
            <input 
              {...register('end_time', { required: true })}
              type="time"
              className="flex-1 border px-3 py-2 rounded"
            />
          </div>
          <input 
            {...register('location')}
            placeholder="Location"
            className="w-full border px-3 py-2 rounded"
          />
          <textarea 
            {...register('address')}
            placeholder="Address"
            className="w-full border px-3 py-2 rounded"
          />

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
            >
              {mode === 'create'
                ? isPending ? 'Saving...' : 'Save'
                : isPending ? 'Updating...' : 'Update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScheduleFormModal;