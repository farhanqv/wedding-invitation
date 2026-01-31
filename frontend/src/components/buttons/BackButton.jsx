// components/BackButton.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { IoArrowBackCircleOutline } from 'react-icons/io5'

const BackButton = ({ fallback = '/dashboard', className = '' }) => {
  const navigate = useNavigate()

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate(fallback)
    }
  }

  return (
    <button
      onClick={handleBack}
      className={`flex items-center gap-1 text-[#C2185B] hover:text-[#E91E63] font-semibold text-base lg:text-2xl ${className}`}
    >
      <IoArrowBackCircleOutline className='mb-0.5' />
      Back
    </button>
  )
}

export default BackButton
