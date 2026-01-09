import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { 
  updateFormData, 
  prevStep, 
  setFieldError, 
  clearFieldError,
  clearAllErrors,
} from "../store/onboardingSlice";
import { register } from "../../auth/store/authSlice";
import Button from "../../../shared/components/ui/Button";
import Input from "../../../shared/components/ui/Input";
import { ArrowBigLeft } from "lucide-react";

const PersonalDetailsPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { formData, userType, errors } = useSelector((state) => state.onboarding);
  const { isLoading } = useSelector((state) => state.auth);
  const [checkeds, setChecked] = useState(false)

  // Local state for the form - matching backend requirements
  const [localData, setLocalData] = useState({
    name: formData.name || "",
    email: formData.email || "",
    phoneNumber: formData.phoneNumber || "",
    pwd: formData.pwd || "",
    confirmPassword: formData.confirmPassword || "",
    acceptTerms: formData.acceptTerms || false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    
    setLocalData({ ...localData, [name]: fieldValue });
    // setChecked(!checkeds)
    // Clear error for this field when user starts typing
    if (errors[name]) {
      dispatch(clearFieldError(name));
    }
  };

  const validateForm = () => {
    dispatch(clearAllErrors());
    let isValid = true;

    // Full Name
    if (!localData.name.trim()) {
      dispatch(setFieldError({ field: 'name', error: 'Full name is required' }));
      isValid = false;
    }

    // Email
    if (!localData.email.trim()) {
      dispatch(setFieldError({ field: 'email', error: 'Email is required' }));
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(localData.email)) {
      dispatch(setFieldError({ field: 'email', error: 'Please enter a valid email' }));
      isValid = false;
    }

    // Phone Number
    if (!localData.phoneNumber.trim()) {
      dispatch(setFieldError({ field: 'phoneNumber', error: 'Phone number is required' }));
      isValid = false;
    } else if (!/^[0-9+\s-()]+$/.test(localData.phoneNumber)) {
      dispatch(setFieldError({ field: 'phoneNumber', error: 'Please enter a valid phone number' }));
      isValid = false;
    }

    // Password
    if (!localData.pwd) {
      dispatch(setFieldError({ field: 'pwd', error: 'Password is required' }));
      isValid = false;
    } else if (localData.pwd.length < 6) {
      dispatch(setFieldError({ field: 'pwd', error: 'Password must be at least 6 characters' }));
      isValid = false;
    }

    // Confirm Password
    if (localData.pwd !== localData.confirmPassword) {
      dispatch(setFieldError({ field: 'confirmPassword', error: 'Passwords do not match' }));
      isValid = false;
    }

    // Terms
    if (!localData.acceptTerms) {
      dispatch(setFieldError({ field: 'acceptTerms', error: 'You must accept the terms and conditions' }));
      isValid = false;
    }

    return isValid;
  };

  const handleNext = async () => {
    if (!validateForm()) {
      return;
    }

    // Update form data in Redux
    dispatch(updateFormData(localData));

    try {
      // Map userType to accountType for backend
      const accountType = userType === 'user' ? 'individual' : 
                         userType === 'driver' ? 'driver' : 
                         userType === 'company' ? 'company' : 'individual';

      // Register user with auth service
      await dispatch(register({
        name: localData.name,
        email: localData.email,
        pwd: localData.pwd,
        phoneNumber: localData.phoneNumber,
        accountType: accountType,
      })).unwrap();

      // Navigate based on user type
      if (userType === 'user') {
        navigate('/booking');
      } else if (userType === 'driver') {
        navigate('/provider/dashboard');
      } else if (userType === 'company') {
        navigate('/provider/dashboard');
      }
    } catch (error) {
      dispatch(setFieldError({ 
        field: 'submit', 
        error: error.message || 'Registration failed. Please try again.' 
      }));
    }
  };

  const handleBack = () => {
    // Save current data before going back
    dispatch(updateFormData(localData));
    dispatch(prevStep());
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-white px-6 py-4 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div onClick={handleBack} className="text-2xl cursor-pointer text-black ">
          <ArrowBigLeft/>
        </div>
        <div className="flex gap-2">
          <div className="w-8 h-1.5 rounded-full bg-gray-200"></div>
          <div className="w-8 h-1.5 rounded-full bg-blue-600"></div>
        </div>
        <div className="w-12"></div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-3">
          Create Your Account
        </h1>
        <p className="text-center text-gray-500 text-sm leading-relaxed mb-6">
          Fill in your details to get started with Expertdex
        </p>

        {/* Error Message */}
        {errors.submit && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
            {errors.submit}
          </div>
        )}

        {/* Account Type Display */}
        <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-xs text-gray-600 mb-1">Account Type</p>
          <p className="text-sm font-semibold text-blue-600 capitalize">
            {userType === 'user' ? 'Individual' : userType}
          </p>
        </div>

        {/* Full Name */}
        <Input
          label="Full Name"
          name="name"
          value={localData.name}
          onChange={handleChange}
          placeholder="John Doe"
          error={errors.name}
          required
        />

        {/* Email */}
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

        {/* Phone Number */}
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

        {/* Password */}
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

        {/* Confirm Password */}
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

        {/* Terms and Conditions */}
        <div className="mb-6">
          <label className="flex items-start cursor-pointer">
            {!checkeds ? <input
              type="checkbox"
              name="acceptTerms"
              checked={localData.acceptTerms}
              onChange={handleChange}
              className="mt-1 mr-3 w-5 h-5  border border-gray-300 rounded hover:bg-black"
              onClick={()=> setChecked(!checkeds)}
            /> :<input type="checkbox" className="border border-gray-300 rounded bg-green-400 mt-1 mr-3 w-5 h-5" />}
            <span className="text-sm text-gray-700">
              I agree to the{' '}
              <span className="text-blue-600 font-semibold">Terms and Conditions</span>
              {' '}and{' '}
              <span className="text-blue-600 font-semibold">Privacy Policy</span>
            </span>
          </label>
          {errors.acceptTerms && (
            <p className="text-red-500 text-xs mt-1">{errors.acceptTerms}</p>
          )}
        </div>
      </main>

      <footer className="pb-8">
        <Button
          disabled={isLoading}
          onClick={handleNext}
        >
          {isLoading ? 'Creating Account...' : 'Create Account'}
        </Button>

        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{' '}
          <span 
            onClick={() => navigate('/login')}
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
          >
            Sign In
          </span>
        </p>
      </footer>
    </div>
  );
};

export default PersonalDetailsPage;