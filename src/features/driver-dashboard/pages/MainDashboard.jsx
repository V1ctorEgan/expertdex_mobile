import React from 'react'
import BottomNavigation from '../components/BottomNavigation'
import { Bell, Settings, Download, TrendingUp, TrendingDown } from "lucide-react";


const MainDashboard = () => {
  const driverName = "John"; // This should come from Redux store

  return (
    <div className='bg-white w-screen h-screen pb-32 px-6 py-6 '>
    <div className="flex justify-between items-center mb-8 border-b border-black/5">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Hi, {driverName}</h1>
          <p className="text-sm text-gray-500">Welcome back</p>
        </div>
        <div className="flex gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell size={24} className="text-gray-700" />
          </button>
          {/* <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings size={24} className="text-gray-700" />
          </button> */}
        </div>
      </div>

        this is the main dashboard page
        <BottomNavigation/>
      
    </div>
  )
}

export default MainDashboard
