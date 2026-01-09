import React from 'react';

const Button = ({ children, onClick, disabled, className = "", variant = "primary" }) => {
  const baseStyles = "w-full py-4 rounded-xl font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-[#007AFF] text-white disabled:bg-blue-300",
    outline: "border-2 border-[#007AFF] text-[#007AFF] bg-white hover:bg-blue-50"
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