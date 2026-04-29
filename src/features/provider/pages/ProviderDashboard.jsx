import React from 'react';
import { Bell, Truck, MapPin, DollarSign, Clock } from "lucide-react";

const ProviderDashboard = () => {
  const providerName = "Provider"; // This should come from Redux store

  return (
    <div className='bg-white w-screen h-screen pb-32 px-6 py-6'>
      <div className="flex justify-between items-center mb-8 border-b border-black/5">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Hi, {providerName}</h1>
          <p className="text-sm text-gray-500">Welcome back</p>
        </div>
        <div className="flex gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell size={24} className="text-gray-700" />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Active Jobs</p>
              <p className="text-2xl font-bold text-blue-900">0</p>
            </div>
            <Truck className="text-blue-500" size={24} />
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Today's Earnings</p>
              <p className="text-2xl font-bold text-green-900">₦0</p>
            </div>
            <DollarSign className="text-green-500" size={24} />
          </div>
        </div>

        <div className="bg-orange-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-600 font-medium">Available Jobs</p>
              <p className="text-2xl font-bold text-orange-900">0</p>
            </div>
            <MapPin className="text-orange-500" size={24} />
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Total Vehicles</p>
              <p className="text-2xl font-bold text-purple-900">0</p>
            </div>
            <Clock className="text-purple-500" size={24} />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-blue-600 text-white p-4 rounded-lg flex flex-col items-center hover:bg-blue-700 transition-colors">
            <Truck size={24} className="mb-2" />
            <span className="text-sm font-medium">View Jobs</span>
          </button>
          <button className="bg-green-600 text-white p-4 rounded-lg flex flex-col items-center hover:bg-green-700 transition-colors">
            <MapPin size={24} className="mb-2" />
            <span className="text-sm font-medium">Track Vehicles</span>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-gray-500 text-center">No recent activity</p>
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboard;