import React from 'react';
import Input from '../../../shared/components/ui/Input';

const SharedFields = ({ localData, handleChange, errors, checkeds, setChecked }) => {
  return (
    <>
      <Input
        label="Full Name"
        name="name"
        value={localData.name}
        onChange={handleChange}
        placeholder="John Doe"
        error={errors.name}
        required
      />

      <Input
        label="Email Address"
        name="email"
        type="email"
        value={localData.email}
        onChange={handleChange}
        placeholder="john.doe@example.com"
        error={errors.email}
        required
      />

      <Input
        label="Phone Number"
        name="phoneNumber"
        type="tel"
        value={localData.phoneNumber}
        onChange={handleChange}
        placeholder="08162878498"
        error={errors.phoneNumber}
        required
      />

      <Input
        label="Password"
        name="pwd"
        type="password"
        value={localData.pwd}
        onChange={handleChange}
        placeholder="At least 6 characters"
        error={errors.pwd}
        required
      />

      <Input
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        value={localData.confirmPassword}
        onChange={handleChange}
        placeholder="Re-enter password"
        error={errors.confirmPassword}
        required
      />

      <div className="mb-6">
        <label className="flex items-start cursor-pointer">
          {!checkeds ? (
            <input
              type="checkbox"
              name="acceptTerms"
              checked={localData.acceptTerms}
              onChange={handleChange}
              className="mt-1 mr-3 w-5 h-5  border border-gray-300 rounded hover:bg-black"
              onClick={() => setChecked(!checkeds)}
            />
          ) : (
            <input
              type="checkbox"
              className="border border-gray-300 rounded bg-green-400 mt-1 mr-3 w-5 h-5"
            />
          )}
          <span className="text-sm text-gray-700">
            I agree to the{' '}
            <span className="text-blue-600 font-semibold">Terms and Conditions</span>
            {' '}and{' '}
            <span className="text-blue-600 font-semibold">Privacy Policy</span>
          </span>
        </label>
      </div>
    </>
  );
};

export default SharedFields;
