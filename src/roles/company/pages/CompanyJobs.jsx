import { useState } from "react";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { MOCK_JOBS } from "../../../data/company/mockData.js";

export function CompanyJobs() {
  const [activeTab, setActiveTab] = useState("Active");

  const filteredJobs = MOCK_JOBS.filter((job) => {
    if (activeTab === "Active") return job.status === "Active";
    if (activeTab === "Completed") return job.status === "Completed";
    if (activeTab === "Cancelled") return job.status === "Cancelled";
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Job Management</h1>
        <p className="text-gray-600">Manage delivery jobs</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-200">
        {["Active", "Completed", "Cancelled"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-sm font-medium transition-colors ${
              activeTab === tab
                ? "border-b-2 border-green-600 text-green-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab} Jobs
          </button>
        ))}
      </div>

      {/* Job Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((job) => (
          <div key={job.id} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Job #{job.id}</h3>
              <StatusBadge status={job.status} />
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <div className="mt-1 h-2 w-2 rounded-full bg-green-500" />
                <div>
                  <p className="text-gray-500">Pickup</p>
                  <p className="text-gray-900">{job.pickup}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                <div>
                  <p className="text-gray-500">Dropoff</p>
                  <p className="text-gray-900">{job.dropoff}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-gray-500">Distance</p>
                  <p className="font-medium text-gray-900">{job.distance}</p>
                </div>
                <div>
                  <p className="text-gray-500">Price</p>
                  <p className="font-medium text-gray-900">{job.price}</p>
                </div>
                <div>
                  <p className="text-gray-500">Driver</p>
                  <p className="font-medium text-gray-900">{job.driver}</p>
                </div>
                <div>
                  <p className="text-gray-500">Vehicle</p>
                  <p className="font-medium text-gray-900">{job.vehicle}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
