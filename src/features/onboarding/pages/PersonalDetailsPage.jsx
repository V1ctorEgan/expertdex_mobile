import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { 
  updateFormData, 
  prevStep, 
  setFieldError, 
  clearFieldError,
  clearAllErrors,
  setProfileImage 
} from "../store/onboardingSlice";
import { register } from "../../auth/store/authSlice";
import Button from "../../../shared/components/ui/Button";
import Input from "../../../shared/components/ui/Input";

const PersonalDetailsPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { formData, userType, errors } = useSelector((state) => state.onboarding);
  const { isLoading } = useSelector((state) => state.auth);

  // Local state for the form
  const [localData, setLocalData] = useState({
    firstName: formData.firstName || "",
    lastName: formData.lastName || "",
    email: formData.email || "",
    phone: formData.phone || "",
    password: formData.password || "",
    confirmPassword: formData.confirmPassword || "",
    bio: formData.bio || "",
    dob: formData.dob || "",
    gender: formData.gender || "",
    companyName: formData.companyName || "",
    acceptTerms: formData.acceptTerms || false,
  });

  const [imagePreview, setImagePreview] = useState(formData.profileImage || null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    
    setLocalData({ ...localData, [name]: fieldValue });
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      dispatch(clearFieldError(name));
    }
  };

  const handleGenderSelect = (gender) => {
    setLocalData({ ...localData, gender });
    if (errors.gender) {
      dispatch(clearFieldError('gender'));
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        dispatch(setFieldError({ field: 'profileImage', error: 'Image size should be less than 5MB' }));
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        dispatch(setFieldError({ field: 'profileImage', error: 'Please upload an image file' }));
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        dispatch(setProfileImage(reader.result));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    dispatch(clearAllErrors());
    let isValid = true;

    // First Name
    if (!localData.firstName.trim()) {
      dispatch(setFieldError({ field: 'firstName', error: 'First name is required' }));
      isValid = false;
    }

    // Last Name
    if (!localData.lastName.trim()) {
      dispatch(setFieldError({ field: 'lastName', error: 'Last name is required' }));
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

    // Phone
    if (!localData.phone.trim()) {
      dispatch(setFieldError({ field: 'phone', error: 'Phone number is required' }));
      isValid = false;
    }

    // Password
    if (!localData.password) {
      dispatch(setFieldError({ field: 'password', error: 'Password is required' }));
      isValid = false;
    } else if (localData.password.length < 6) {
      dispatch(setFieldError({ field: 'password', error: 'Password must be at least 6 characters' }));
      isValid = false;
    }

    // Confirm Password
    if (localData.password !== localData.confirmPassword) {
      dispatch(setFieldError({ field: 'confirmPassword', error: 'Passwords do not match' }));
      isValid = false;
    }

    // Terms
    if (!localData.acceptTerms) {
      dispatch(setFieldError({ field: 'acceptTerms', error: 'You must accept the terms and conditions' }));
      isValid = false;
    }

    // Company Name (for company users)
    if (userType === 'company' && !localData.companyName.trim()) {
      dispatch(setFieldError({ field: 'companyName', error: 'Company name is required' }));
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
      // Register user with auth service
      await dispatch(register({
        ...localData,
        userType,
        profileImage: imagePreview,
      })).unwrap();

      // Navigate based on user type
      if (userType === 'user') {
        navigate('/dashboard');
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
        <div onClick={handleBack} className="text-2xl">
          ←
        </div>
        <div className="flex gap-2">
          <div className="w-8 h-1.5 rounded-full bg-gray-200"></div>
          <div className="w-8 h-1.5 rounded-full bg-blue-600"></div>
        </div>
        <div className="w-12"></div> {/* Spacer */}
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-3">
          Complete Your Profile-
        </h1>
        <p className="text-center text-gray-500 text-sm leading-relaxed mb-6">
          We would like to know more about you so that we can personalize your experience
        </p>

        {/* Error Message */}
        {errors.submit && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
            {errors.submit}
          </div>
        )}

        {/* Profile Image Placeholder */}
        <div className="flex justify-center mb-8">
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center border-2 border-dashed border-gray-400 hover:border-blue-500 transition-colors overflow-hidden">
              {imagePreview ? (
                <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl text-gray-500">+</span>
              )}
            </div>
          </label>
        </div>
        {errors.profileImage && (
          <p className="text-red-500 text-sm text-center -mt-6 mb-4">{errors.profileImage}</p>
        )}

        {/* Name Fields */}
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="First Name"
            name="firstName"
            value={localData.firstName}
            onChange={handleChange}
            placeholder="John"
          />
          {errors.firstName && (
            <p className="text-red-500 text-xs -mt-3 col-span-1">{errors.firstName}</p>
          )}
          
          <Input
            label="Last Name"
            name="lastName"
            value={localData.lastName}
            onChange={handleChange}
            placeholder="Doe"
          />
          {errors.lastName && (
            <p className="text-red-500 text-xs -mt-3 col-span-1">{errors.lastName}</p>
          )}
        </div>

        {/* Company Name (only for companies) */}
        {userType === 'company' && (
          <>
            <Input
              label="Company Name"
              name="companyName"
              value={localData.companyName}
              onChange={handleChange}
              placeholder="Your Company Name"
            />
            {errors.companyName && (
              <p className="text-red-500 text-xs -mt-3 mb-3">{errors.companyName}</p>
            )}
          </>
        )}

        <Input
          label="Email"
          name="email"
          type="email"
          value={localData.email}
          onChange={handleChange}
          placeholder="john.doe@example.com"
        />
        {errors.email && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.email}</p>
        )}

        <Input
          label="Phone number"
          name="phone"
          type="tel"
          value={localData.phone}
          onChange={handleChange}
          placeholder="+234 803 456 7890"
        />
        {errors.phone && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.phone}</p>
        )}

        <Input
          label="Password"
          name="password"
          type="password"
          value={localData.password}
          onChange={handleChange}
          placeholder="At least 6 characters"
        />
        {errors.password && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.password}</p>
        )}

        <Input
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          value={localData.confirmPassword}
          onChange={handleChange}
          placeholder="Re-enter password"
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.confirmPassword}</p>
        )}

        <Input
          label="Bio"
          name="bio"
          isTextArea
          value={localData.bio}
          onChange={handleChange}
          placeholder="Tell us about yourself..."
        />

        <Input
          label="Date of Birth"
          name="dob"
          type="date"
          value={localData.dob}
          onChange={handleChange}
        />

        <div className="mb-6">
          <label className="block text-sm font-bold mb-2 text-gray-900">
            Gender
          </label>
          <div className="grid grid-cols-2 gap-3">
            {["Male", "Female"].map((g) => (
              <div
                key={g}
                type="button"
                onClick={() => handleGenderSelect(g)}
                className={`py-3 rounded-xl border transition-all font-medium text-center ${
                  localData.gender === g
                    ? "border-blue-600 bg-blue-50 text-blue-600"
                    : "border-gray-900 text-gray-900"
                }`}
              >
                {g}
              </div>
            ))}
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="mb-6">
          <label className="flex items-start cursor-pointer">
            <input
              type="checkbox"
              name="acceptTerms"
              checked={localData.acceptTerms}
              onChange={handleChange}
              className="mt-1 mr-3 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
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
          className="text-center"
        >
          {isLoading ? 'Creating Account...' : 'Complete Registration'}
        </Button>

        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{' '}
          <span 
            onClick={() => navigate('/login')}
            className="text-blue-600 font-semibold cursor-pointer hover:underline text-center "
          >
            Sign In
          </span>
        </p>
      </footer>
    </div>
  );
};

export default PersonalDetailsPage;