import React from 'react';

const Input = ({ label, type = "text", value, onChange, placeholder, isTextArea, name }) => {
  const baseClasses = "w-full px-4 py-3 rounded-xl border border-gray-900 focus:border-blue-600 outline-none transition-all text-sm";
  
  return (
    <div className="mb-4 w-full">
      {label && <label className="block text-sm font-bold mb-1.5 text-gray-900">{label}</label>}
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
    </div>
  );
};

export default Input;