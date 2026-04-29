import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
// import of mock data removed; recent locations should be fetched from backend or derived from user history

import { WhereIcon } from '../../../shared/components/icon/icon';

const BookingHomePage = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

   const handleWhereToClick = () => {
  
      navigate('/booking/route')

    
  };

  const handleLocationSelect = (location) => {
    navigate('/booking/route', { state: { pickupLocation: location } });
  };

  const handleMenuClick = () => {
    // TODO: Open side menu/drawer
    console.log('Menu clicked');
  };

  const handleProfileClick = () => {
    // TODO: Implement user profile
    console.log('Profile clicked');
  };

  return (
    <div className="min-h-screen bg-white pb-24    max-w-md">
      {/* Header */}
      <div className="bg-white px-12 pt-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <div 
            onClick={handleMenuClick}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <span className="text-xl">☰</span>
          </div>
          <div className="flex-1 mx-4">
            <p className="text-[15px] font-semibold text-gray-900">
              Deliver anywhere, Anytime
            </p>
            {user && (
              <p className="text-xs text-gray-500 mt-0.5">
                Hi, {user.firstName}!
              </p>
            )}
          </div>
          <div 
            onClick={handleProfileClick}
            className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center hover:bg-blue-100 transition-colors"
          >
            {user?.avatar ? (
              <img 
                src={user.avatar} 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span className="text-blue-600">👤</span>
            )}
          </div>
        </div>
      </div>

      {/* Where To Section */}
      <div className="px-4 w-full h-12 mt-4 mb-3">
        <div
          onClick={handleWhereToClick}
          className="w-full bg-white rounded-2xl p-4 flex items-center shadow-sm border border-gray-900 hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mr-3">
            <span className="text-lg">🔍</span>
          </div>
          <span className="text-black font-medium">Where to?</span>
          <div className="ml-auto w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
            <WhereIcon />
          </div>
        </div>
      </div>

      {/* Recent Locations */}
      <div className="px-6 mt-8">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          Recent locations
        </h3>
        <div className="space-y-2">
          {/* recentLocations should come from user booking history or backend; placeholder array used for now */}
          {[].slice(0, 5).map((location) => (
            <div
              key={location.id}
              onClick={() => handleLocationSelect(location)}
              className="w-full bg-white rounded-xl p-4 flex items-center hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                <span className="text-lg">📍</span>
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-gray-900">
                  {location.name}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {location.address}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Request Transport Button - Fixed at bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6 max-w-md mx-auto">
        <div
          onClick={handleWhereToClick}
          className="w-full py-4 rounded-xl font-semibold transition-all text-center bg-blue-600 text-white active:scale-[0.98] hover:bg-blue-700 cursor-pointer"
        >
          Request Transport
        </div>
      </div>
    </div>
  );
};

export default BookingHomePage;