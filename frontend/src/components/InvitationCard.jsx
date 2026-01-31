import React from 'react'
import ButtonPrimary from './buttons/ButtonPrimary'
import { FaGlobe } from 'react-icons/fa'
import { HiMiniAdjustmentsHorizontal } from "react-icons/hi2"
import { Link } from 'react-router-dom'
import { FaEnvelope } from "react-icons/fa"

const InvitationCard = ({ title, date, website, onManage }) => {
  return (
    <div className="bg-white rounded-md mx-auto lg:p-6 p-4 flex gap-3 items-center relative">
      {/* Icon */}
      <div className="flex-shrink-0 text-maroon text-6xl cursor-pointer" onClick={onManage}>
        <FaEnvelope className="text-pink-500" />
      </div>

      {/* Info */}
      <div className="flex-1 space-y-1">
        <p className="font-bold text-sm lg:text-lg">{title}</p>
        <p className="text-gray-500 text-xs lg:text-sm">{date}</p>
        
        <Link to={website} className='flex text-[#C2185B] hover:text-[#E91E63] gap-1 items-center text-xs lg:text-base'>
          <FaGlobe className="text-base mb-0.5" />
          <p className='hidden lg:block'>View Website</p>
          <p className='lg:hidden'>View Web</p>
        </Link>
        
      </div>

      {/* Manage Button */}
      <div className="absolute bottom-2 right-3 lg:bottom-4 lg:right-4 text-xs lg:text-lg">
        <ButtonPrimary onClick={onManage} className="flex items-center gap-2 px-3 py-2">
          <HiMiniAdjustmentsHorizontal className="text-white" />
          Manage
        </ButtonPrimary>
      </div>
    </div>
  )
}

export default InvitationCard
