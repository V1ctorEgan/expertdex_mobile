import React, { useState } from 'react';
import { Activity, Check } from 'lucide-react';

/**
 * DriverAvailabilityToggle Component
 * Allows drivers to toggle their availability status for jobs
 */
const DriverAvailabilityToggle = ({
  isAvailable = false,
  onToggle,
  disabled = false,
  showStatus = true,
}) => {
  const handleToggle = () => {
    if (!disabled && onToggle) {
      onToggle();
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            Availability Status
          </h3>
          <p className="text-sm text-gray-600">
            Toggle to show you're available for jobs
          </p>
        </div>
        <button
          onClick={handleToggle}
          disabled={disabled}
          className={`relative inline-flex items-center h-8 w-16 rounded-full transition-colors ${
            isAvailable ? 'bg-green-500' : 'bg-gray-300'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:opacity-90'}`}
        >
          <span
            className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
              isAvailable ? 'translate-x-9' : 'translate-x-1'
            }`}
          >
            {isAvailable && (
              <div className="w-full h-full flex items-center justify-center">
                <Check size={14} className="text-green-500" />
              </div>
            )}
          </span>
        </button>
      </div>

      {showStatus && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <Activity
              size={16}
              className={isAvailable ? 'text-green-600' : 'text-gray-400'}
            />
            <span className={`text-sm font-semibold ${isAvailable ? 'text-green-600' : 'text-gray-500'}`}>
              {isAvailable ? 'You are available for jobs' : 'You are currently offline'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DriverAvailabilityToggle;
