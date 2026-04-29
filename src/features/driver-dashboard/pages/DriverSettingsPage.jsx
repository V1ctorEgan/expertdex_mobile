import React from 'react';
import { ChevronRight, Bell, Shield, Globe, Car, LogOut, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../../auth/store/authSlice';
import BottomNavigation from '../components/BottomNavigation';

const DriverSettingsPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleBack = () => {
    navigate('/driver/profile');
  };

  const settingsItems = [
    {
      label: 'Notifications',
      icon: Bell,
      action: () => {}, // TODO: Implement notifications settings
    },
    {
      label: 'Privacy & Security',
      icon: Shield,
      action: () => {}, // TODO: Implement privacy settings
    },
  
    {
      label: 'Vehicle Settings',
      icon: Car,
      action: () => {}, // TODO: Implement vehicle settings
    },
  ];

  return (
    <div className="w-screen h-screen bg-gray-50 pb-32">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-6 py-4 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <h1 className="text-lg font-bold text-gray-900">Settings</h1>
          <div className="w-12"></div>
        </div>
      </div>

      <div className="bg-white mt-4">
        <div className="px-6 py-4">
          {settingsItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={item.action}
                className="w-full flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} className="text-gray-600" />
                  <span className="text-gray-900">{item.label}</span>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </button>
            );
          })}

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0 text-red-600"
          >
            <div className="flex items-center gap-3">
              <LogOut size={20} />
              <span>Logout</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default DriverSettingsPage;