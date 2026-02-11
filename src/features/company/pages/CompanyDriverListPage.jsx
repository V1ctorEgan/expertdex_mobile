import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, Phone, Eye } from "lucide-react";
import driverfemale from "../../../../public/image/foureyesdriver.jpg";

const CompanyDriverListPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const drivers = [
    {
      id: 1,
      name: "John Doe",
      phone: "08012345678",
      email: "john@example.com",
      status: "Active",
      joinDate: "2024-06-15",
      totalJobs: 145,
      rating: 4.8,
      profileImage: "/image/femidriver.jpg",
    },
    {
      id: 2,
      name: "Jane Smith",
      phone: "08087654321",
      email: "jane@example.com",
      status: "Active",
      joinDate: "2024-08-20",
      totalJobs: 98,
      rating: 4.6,
      profileImage: driverfemale,
    },
    {
      id: 3,
      name: "Michael Johnson",
      phone: "08034567890",
      email: "michael@example.com",
      status: "Pending",
      joinDate: "2025-01-10",
      totalJobs: 0,
      rating: 0,
      profileImage: "/image/americadriver.jpg",
    },
    {
      id: 4,
      name: "Sarah Williams",
      phone: "08056789012",
      email: "sarah@example.com",
      status: "Active",
      joinDate: "2024-09-05",
      totalJobs: 156,
      rating: 4.9,
      profileImage: "/image/americadriver.jpg",
    },
    {
      id: 5,
      name: "David Brown",
      phone: "08078901234",
      email: "david@example.com",
      status: "Inactive",
      joinDate: "2024-05-12",
      totalJobs: 67,
      rating: 4.2,
      profileImage: "/image/americadriver.jpg"
    },
    {
      id: 6,
      name: "Emma Wilson",
      phone: "08023456789",
      email: "emma@example.com",
      status: "Active",
      joinDate: "2024-07-22",
      totalJobs: 189,
      rating: 4.7,
      profileImage: driverfemale,
    },
  ];

  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch =
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone.includes(searchQuery) ||
      driver.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === "all" || driver.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-50 text-green-700 border-green-200";
      case "Pending":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case "Inactive":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen w-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate("/company/drivers")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Driver List</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Search and Filter */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          {/* Search */}
          <div className="relative mb-4">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, phone, or email..."
              className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {["all", "Active", "Pending", "Inactive"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-full font-bold whitespace-nowrap transition-colors ${
                  filterStatus === status
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {status === "all" ? "All" : status}
              </button>
            ))}
          </div>
        </div>

        {/* Drivers List */}
        <div className="space-y-3">
          {filteredDrivers.map((driver) => (
            <div
              key={driver.id}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-4">
                {/* Profile Image */}
                <div className="shrink-0">
                  <img
                    src={driver.profileImage}
                    alt={driver.name}
                    className="w-16 h-16 rounded-full object-cover border border-gray-200"
                  />
                </div>

                {/* Driver Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900">{driver.name}</h3>
                      <p className="text-xs text-gray-500">{driver.email}</p>
                    </div>
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded border ${getStatusColor(
                        driver.status
                      )}`}
                    >
                      {driver.status}
                    </span>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="text-xs">
                      <p className="text-gray-500">Joined</p>
                      <p className="font-bold text-gray-900">{driver.joinDate}</p>
                    </div>
                    <div className="text-xs">
                      <p className="text-gray-500">Jobs</p>
                      <p className="font-bold text-gray-900">{driver.totalJobs}</p>
                    </div>
                    <div className="text-xs">
                      <p className="text-gray-500">Rating</p>
                      <p className="font-bold text-gray-900">
                        {driver.rating > 0 ? `${driver.rating} ⭐` : "N/A"}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        navigate(`/company/drivers/profile/${driver.id}`)
                      }
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 font-bold rounded-lg hover:bg-blue-100 transition-colors text-sm"
                    >
                      <Eye size={14} />
                      View Profile
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition-colors text-sm">
                      <Phone size={14} />
                      Call
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDrivers.length === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <p className="text-gray-600">
              {searchQuery || filterStatus !== "all"
                ? "No drivers found matching your search"
                : "No drivers available"}
            </p>
          </div>
        )}

        {/* Summary */}
        <div className="mt-6 bg-blue-50 rounded-lg border border-blue-200 p-4">
          <p className="text-sm text-blue-900">
            <span className="font-bold">{filteredDrivers.length}</span> driver(s) displayed
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanyDriverListPage;
