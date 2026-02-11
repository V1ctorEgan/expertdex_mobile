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
import SharedFields from "../components/SharedFields";
import Driversignup from "./driver/Driversignup";
import CompanyOnboarding from "../../company/pages/CompanyOnboarding";
import { ArrowBigLeft } from "lucide-react";

const PersonalDetailsPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { formData, userType, errors } = useSelector((state) => state.onboarding);
  const { isLoading } = useSelector((state) => state.auth);

  // If a role-specific full signup page exists, render it exclusively
  if (userType === 'driver') return <Driversignup />;
  if (userType === 'company') return <CompanyOnboarding />;

  // Local state for the form - matching backend requirements
  const [localData, setLocalData] = useState({
    name: formData.name || "",
    email: formData.email || "",
    phoneNumber: formData.phoneNumber || "",
    pwd: formData.pwd || "",
    confirmPassword: formData.confirmPassword || "",
    acceptTerms: formData.acceptTerms || false,
  });

  const [checkeds, setChecked] = useState(false)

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

    // persist common fields to onboarding slice
    dispatch(updateFormData(localData));

    // build unified payload (role, commonFields, roleSpecificFields)
    const commonKeys = ['name','email','phoneNumber','pwd','confirmPassword','acceptTerms'];
    const roleSpecificFields = Object.keys(formData || {}).reduce((acc, key) => {
      if (!commonKeys.includes(key)) acc[key] = formData[key];
      return acc;
    }, {});

    const unifiedPayload = {
      role: userType,
      commonFields: { ...localData },
      roleSpecificFields,
    };

    // expose the unified payload (keeps previous behaviour for user signup)
    console.log('unifiedSignupPayload', unifiedPayload);

    try {
      if (userType === 'user') {
        const accountType = userType === 'user' ? 'individual' : 
                           userType === 'driver' ? 'driver' : 
                           userType === 'company' ? 'company' : 'individual';

        await dispatch(register({
          name: localData.name,
          email: localData.email,
          pwd: localData.pwd,
          phoneNumber: localData.phoneNumber,
          accountType: accountType,
        })).unwrap();

        navigate('/booking');
      } else {
        // For driver/company we only save data here; role-specific components handle their own flows
        // Data is already persisted via updateFormData; user can continue with role-specific steps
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

        {/* Shared/common fields */}
        <SharedFields
          localData={localData}
          handleChange={handleChange}
          errors={errors}
          checkeds={checkeds}
          setChecked={setChecked}
        />

        {/* Role specific fields/components */}
        {userType === 'driver' && (
          <div className="mt-4">
            <h2 className="text-lg font-semibold mb-2">Driver Details</h2>
            <Driversignup />
          </div>
        )}

        {userType === 'company' && (
          <div className="mt-4">
            <h2 className="text-lg font-semibold mb-2">Company Verification</h2>
            <CompanyOnboardingStep2 />
          </div>
        )}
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