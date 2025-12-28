import React from 'react';

const Button = ({ children, onClick, disabled, className = "", variant = "primary" }) => {
  const baseStyles = "w-full py-4 rounded-xl font-semibold transition-all duration-200 active:scale-[0.98]";
  const variants = {
    primary: "bg-[#007AFF] text-white disabled:bg-blue-300",
    outline: "border border-gray-300 text-gray-700 bg-white"
  };

  return (
    <div 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className} text-center`}
    >
      {children}
    </div>
  );
};

export default Button;