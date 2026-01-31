import React from 'react'
import Button from './Button'

const ButtonPrimary = ({ children, className = "", ...props }) => {
  return (
    <Button
      {...props}
      className={`
        bg-[#C2185B] text-white 
        hover:bg-[#E91E63]
        ${className}
      `}
    >
      {children}
    </Button>
  )
}

export default ButtonPrimary
