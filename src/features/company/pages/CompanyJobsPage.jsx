import React from "react";
import { Briefcase, Clock, CheckCircle, AlertCircle } from "lucide-react";
import CompanyBottomNavigation from "../components/CompanyBottomNavigation";

const CompanyJobsPage = () => {
  const jobs = [
    { id: 1, title: "Delivery to Marina", status: "In Progress", driver: "John Doe", time: "2:30 PM" },
    { id: 2, title: "Pickup from Warehouse", status: "Pending", driver: "Unassigned", time: "3:00 PM" },
    { id: 3, title: "Express Delivery", status: "Completed", driver: "Jane Smith", time: "1:45 PM" },
    { id: 4, title: "Bulk Transport", status: "In Progress", driver: "Sarah Williams", time: "4:15 PM" },
    { id: 5, title: "Same Day Delivery", status: "Pending", driver: "Unassigned", time: "4:45 PM" },
    { id: 6, title: "Special Handling", status: "Delayed", driver: "Michael Johnson", time: "2:00 PM" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-50 text-green-700";
      case "In Progress":
        return "bg-blue-50 text-blue-700";
      case "Pending":
        return "bg-yellow-50 text-yellow-700";
      case "Delayed":
        return "bg-red-50 text-red-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen w-screen  bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Jobs</h1>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 py-4 grid grid-cols-4 gap-3">
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-blue-600">4</p>
          <p className="text-xs text-blue-700">In Progress</p>
        </div>
        <div className="bg-yellow-50 rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-yellow-600">2</p>
          <p className="text-xs text-yellow-700">Pending</p>
        </div>
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-green-600">8</p>
          <p className="text-xs text-green-700">Completed</p>
        </div>
        <div className="bg-red-50 rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-red-600">1</p>
          <p className="text-xs text-red-700">Delayed</p>
        </div>
      </div>

      {/* Jobs List */}
      <div className="px-6 py-4">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {jobs.map((job) => (
            <div key={job.id} className="border-b border-gray-200 last:border-0 p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-start gap-3">
                  <Briefcase size={20} className="text-gray-400 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900">{job.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{job.driver}</p>
                  </div>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded ${getStatusColor(job.status)}`}>
                  {job.status}
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Clock size={12} />
                {job.time}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <CompanyBottomNavigation activeTab="jobs" />
    </div>
  );
};

export default CompanyJobsPage;
