import { useState } from "react";
import { Eye, Edit, Ban, CheckCircle, Trash2 } from "lucide-react";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { MOCK_DRIVERS } from "../../../data/company/mockData.js";

export function CompanyDrivers() {
  const [drivers, setDrivers] = useState(MOCK_DRIVERS);

  const toggleDriverStatus = (id) => {
    setDrivers(drivers.map((d) => 
      d.id === id ? { ...d, status: d.status === "Active" ? "Suspended" : "Active" } : d
    ));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Driver Management</h1>
        <p className="text-gray-600">Manage your company drivers</p>
      </div>

      {/* Drivers Table */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Driver</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Phone</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Vehicle</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Completed Jobs</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Earnings</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {drivers.map((driver) => (
                <tr key={driver.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={driver.image} alt={driver.name} className="h-12 w-12 rounded-full object-cover" />
                      <span className="font-medium text-gray-900">{driver.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{driver.phone}</td>
                  <td className="px-6 py-4 text-gray-600">{driver.vehicle}</td>
                  <td className="px-6 py-4 text-gray-600">{driver.completedJobs}</td>
                  <td className="px-6 py-4 text-gray-600">{driver.earnings}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={driver.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-500 hover:text-gray-700">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-gray-700">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => toggleDriverStatus(driver.id)}
                        className={`p-2 ${driver.status === "Active" ? "text-yellow-500 hover:text-yellow-700" : "text-green-500 hover:text-green-700"}`}
                        title={driver.status === "Active" ? "Suspend" : "Activate"}
                      >
                        {driver.status === "Active" ? <Ban className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                      </button>
                      <button className="p-2 text-red-500 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
