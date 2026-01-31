import React from 'react';
import Button from './Button';

const ButtonDanger = ({ children, className = '', ...props }) => { // FIX: was exporting ButtonPrimary
  return (
    <Button
      {...props}
      className={`
        bg-[#f71c14] text-white 
        hover:bg-[#d11812]
        ${className}
      `}
    >
      {children}
    </Button>
  );
};

export default ButtonDanger;