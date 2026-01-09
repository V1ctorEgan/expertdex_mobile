import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setUserType, nextStep } from '../store/onboardingSlice';
import Button from '../../../shared/components/ui/Button';

const RoleSelectionPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userType } = useSelector((state) => state.onboarding);
  
  const roles = [
    { id: 'user', label: 'User' },
    { id: 'driver', label: 'Driver' },
    { id: 'company', label: 'Company' },
  ];

  const handleRoleSelect = (roleId) => {
    dispatch(setUserType(roleId));
  };

  const handleNext = () => {
    console.log(userType)
    dispatch(nextStep());
    if (userType === "user") {
      navigate('/onboarding/details');
    }else if (userType === 'driver') {
        navigate('/onboarding/driversignup');
      } 
      else {
        navigate('/onboarding/details');
      }
    
  };

  const handleBack = () => {
    navigate('/login');
  }
  

  const handleSkip = () => {
    // Default to user if skipped
    dispatch(setUserType('user'));
    dispatch(nextStep());
    navigate('/onboarding/details');
  };

  return (
    <div className="min-h-screen bg-white px-6 py-4 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center mb-16">
        <div onClick={handleBack} className="text-2xl">
          ←
        </div>
        <div className="flex gap-2">
          <div className="w-8 h-1.5 rounded-full bg-blue-600"></div>
          <div className="w-8 h-1.5 rounded-full bg-gray-200"></div>
        </div>
        <div onClick={handleSkip} className="text-gray-400 font-medium">
          Skip
        </div>
      </header>

      {/* Content */}
      <main className="flex-1">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-3">
          Welcome to Expertdex
        </h1>
        <p className="text-center text-gray-500 text-sm leading-relaxed mb-10 px-4">
          Choose a niche where you belong. This will help us to generate feed that suit your field
        </p>

        <div className="mb-10">
          <label className="text-sm font-bold text-gray-900 mb-3 block">
            Select Niche
          </label>
          <div className="grid grid-cols-3 gap-3">
            {roles.map((role) => (
              <div
                key={role.id}
                onClick={() => handleRoleSelect(role.id)}
                className={`py-3 jus  rounded-full border transition-all text-sm font-medium text-center ${
                  userType === role.id
                    ? "border-blue-600 bg-blue-50 text-blue-600"
                    : "border-gray-900 text-gray-900 bg-white"
                }`}
              >
                {role.label}
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer Action */}
      <footer className="pb-8">
        <Button 
          disabled={!userType}
          onClick={handleNext}
          className='text-center'
        >
          Next
        </Button>
      </footer>
    </div>
  );
};

export default RoleSelectionPage;