import React from 'react'
import Button from './Button'

const ButtonSecondary = ({ children, className = "", ...props }) => {
  return (
    <Button
      {...props}
      className={`
        bg-[#FCE4EC] text-[#AD1457] 
        hover:bg-[#C2185B] hover:text-white
        ${className}
      `}
    >
      {children}
    </Button>
  )
}

export default ButtonSecondary
