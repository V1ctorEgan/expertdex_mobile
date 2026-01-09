import React from 'react';

const Input = ({ 
  label, 
  type = "text", 
  value, 
  onChange, 
  placeholder, 
  isTextArea, 
  name,
  error,
  required = false,
}) => {
  const baseClasses = `w-full px-4 py-3 rounded-xl border transition-all text-sm
    text-gray-900 bg-white
    placeholder:text-gray-400
    focus:outline-none
    disabled:bg-gray-100 disabled:cursor-not-allowed
    ${error ? 'border-red-500 focus:border-red-500' : 'border-gray-900 focus:border-blue-600'}`;
  
  return (
    <div className="mb-4 w-full">
      {label && (
        <label className="block text-sm font-bold mb-1.5 text-gray-900">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {isTextArea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${baseClasses} min-h-25 resize-none`}
        />
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={baseClasses}
        />
      )}
      {error && (
        <p className="text-red-500 text-xs mt-1">{error}</p>
      )}
    </div>
  );
};

export default Input;