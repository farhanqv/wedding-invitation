import React from 'react'

const Button = ({ children, className = "", ...props }) => {
  return (
    <button
      {...props}
      className={`rounded-md font-bold transition-colors duration-200 items-center ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
