import React from 'react';

const Button = ({
  children,
  onClick,  
  className = '',               
  type = 'button',              
  disabled = false,            
}) => {


  // common styles for the button goes here
  const baseClass = `
    px-4
    rounded-full
    bg-blue-500
    py-4
  `
 
  return (
    <button
      type={type}
      className={`${className} ${baseClass} `}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
