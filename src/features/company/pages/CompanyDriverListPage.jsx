import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, Phone, Eye, Filter, Award, FileCheck, MapPin } from "lucide-react";
import { VEHICLE_CATEGORIES } from "../../../shared/constants/vehicleTypes";
// import driverfemale from "../../../../public/image/foureyesdriver.jpg";
// Use public URL for images in public directory
const driverfemale = "/image/foureyesdriver.jpg";

const CompanyDriverListPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [vehicleTypeFilter, setVehicleTypeFilter] = useState("all");
  const [verificationFilter, setVerificationFilter] = useState("all");

  const drivers = [
    {
      id: 1,
      name: "",
      phone: "08012345678",
      email: "john@example.com",
      availability: "available",
      hasVehicle: true,
      vehicleType: "van",
      vehicleSubtype: "mini_van",
      color: "White",
      joinDate: "2024-06-15",
      totalJobs: 145,
      rating: 4.8,
      licenseVerified: true,
      profileImage: "/image/femidriver.jpg",
    },
    {
      id: 2,
      name: "Jane Smith",
      phone: "08087654321",
      email: "jane@example.com",
      availability: "busy",
      hasVehicle: true,
      vehicleType: "pickup",
      vehicleSubtype: "medium_pickup",
      color: "Blue",
      joinDate: "2024-08-20",
      totalJobs: 98,
      rating: 4.6,
      licenseVerified: true,
      profileImage: driverfemale,
    },
    {
      id: 3,
      name: "Michael Johnson",
      phone: "08034567890",
      email: "michael@example.com",
      availability: "offline",
      hasVehicle: false,
      vehicleType: null,
      vehicleSubtype: null,
      color: null,
      joinDate: "2025-01-10",
      totalJobs: 0,
      rating: 0,
      licenseVerified: false,
      profileImage: "/image/americadriver.jpg",
    },
    {
      id: 4,
      name: "Sarah Williams",
      phone: "08056789012",
      email: "sarah@example.com",
      availability: "available",
      hasVehicle: true,
      vehicleType: "dyna",
      vehicleSubtype: "dyna_standard",
      color: "Red",
      joinDate: "2024-09-05",
      totalJobs: 156,
      rating: 4.9,
      licenseVerified: true,
      profileImage: "/image/americadriver.jpg",
    },
    {
      id: 5,
      name: "David Brown",
      phone: "08078901234",
      email: "david@example.com",
      availability: "offline",
      hasVehicle: true,
      vehicleType: "van",
      vehicleSubtype: "cargo_van",
      color: "Silver",
      joinDate: "2024-05-12",
      totalJobs: 67,
      rating: 4.2,
      licenseVerified: true,
      profileImage: "/image/americadriver.jpg"
    },
    {
      id: 6,
      name: "Emma Wilson",
      phone: "08023456789",
      email: "emma@example.com",
      availability: "available",
      hasVehicle: true,
      vehicleType: "flatbed",
      vehicleSubtype: "box_large",
      color: "Green",
      joinDate: "2024-07-22",
      totalJobs: 189,
      rating: 4.7,
      licenseVerified: true,
      profileImage: driverfemale,
    },
  ];

  const filteredDrivers = useMemo(() => {
    return drivers.filter((driver) => {
      const matchesSearch =
        driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        driver.phone.includes(searchQuery) ||
        driver.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesAvailability =
        availabilityFilter === "all" || driver.availability === availabilityFilter;

      const matchesVehicleType =
        vehicleTypeFilter === "all" ||
        (vehicleTypeFilter === "has-vehicle" && driver.hasVehicle) ||
        (vehicleTypeFilter === "no-vehicle" && !driver.hasVehicle) ||
        driver.vehicleType === vehicleTypeFilter;

      const matchesVerification =
        verificationFilter === "all" ||
        (verificationFilter === "verified" && driver.licenseVerified) ||
        (verificationFilter === "unverified" && !driver.licenseVerified);

      return (
        matchesSearch &&
        matchesAvailability &&
        matchesVehicleType &&
        matchesVerification
      );
    });
  }, [drivers, searchQuery, availabilityFilter, vehicleTypeFilter, verificationFilter]);

  const getAvailabilityColor = (availability) => {
    switch (availability) {
      case "available":
        return "bg-green-100 text-green-800";
      case "busy":
        return "bg-yellow-100 text-yellow-800";
      case "offline":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getAvailabilityLabel = (availability) => {
    return availability.charAt(0).toUpperCase() + availability.slice(1);
  };

  const getVehicleTypeIcon = (vehicleType) => {
    const category = VEHICLE_CATEGORIES.find((cat) => cat.id === vehicleType);
    return category?.icon || "🚗";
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
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search size={18} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone, or email..."
            className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter size={18} className="text-gray-600" />
            <h3 className="font-bold text-gray-900">Filters</h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {/* Availability Filter */}
            <div>
              <label className="text-xs font-bold text-gray-700 mb-2 block">
                Availability
              </label>
              <select
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 text-gray-900"
              >
                <option value="all">All Status</option>
                <option value="available">Available</option>
                <option value="busy">Busy</option>
                <option value="offline">Offline</option>
              </select>
            </div>

            {/* Vehicle Type Filter */}
            <div>
              <label className="text-xs font-bold text-gray-700 mb-2 block">
                Vehicle Type
              </label>
              <select
                value={vehicleTypeFilter}
                onChange={(e) => setVehicleTypeFilter(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 text-gray-900"
              >
                <option value="all">All Vehicles</option>
                <option value="has-vehicle">Has Vehicle</option>
                <option value="no-vehicle">No Vehicle</option>
                {VEHICLE_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Verification Filter */}
            <div>
              <label className="text-xs font-bold text-gray-700 mb-2 block">
                License Verification
              </label>
              <select
                value={verificationFilter}
                onChange={(e) => setVerificationFilter(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 text-gray-900"
              >
                <option value="all">All</option>
                <option value="verified">Verified</option>
                <option value="unverified">Unverified</option>
              </select>
            </div>
          </div>
        </div>

        {/* Drivers List */}
        {filteredDrivers.length > 0 ? (
          <div className="space-y-4">
            {filteredDrivers.map((driver) => (
              <div
                key={driver.id}
                className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  {/* Driver Avatar */}
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 overflow-hidden">
                    {driver.profileImage ? (
                      <img
                        src={driver.profileImage}
                        alt={driver.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-lg font-bold text-blue-600">
                        {driver.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>

                  {/* Driver Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-gray-900">{driver.name}</h3>
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${getAvailabilityColor(
                          driver.availability
                        )}`}
                      >
                        {getAvailabilityLabel(driver.availability)}
                      </span>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col gap-1 mb-3">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Phone size={14} />
                        {driver.phone}
                      </div>
                      {driver.email && (
                        <div className="flex items-center gap-2 text-xs text-gray-600 truncate">
                          📧 {driver.email}
                        </div>
                      )}
                    </div>

                    {/* Vehicle Info */}
                    {driver.hasVehicle && driver.vehicleSubtype ? (
                      <div className="mb-3 p-2 bg-blue-50 rounded border border-blue-200">
                        <p className="text-xs font-semibold text-blue-900 mb-1">
                          {getVehicleTypeIcon(driver.vehicleType)} {VEHICLE_CATEGORIES.find((cat) => cat.id === driver.vehicleType)
                            ?.subtypes.find((s) => s.id === driver.vehicleSubtype)
                            ?.name || driver.vehicleSubtype}
                          {driver.color && ` – ${driver.color}`}
                        </p>
                        <p className="text-xs text-blue-700">
                          {VEHICLE_CATEGORIES.find((cat) => cat.id === driver.vehicleType)?.name}
                        </p>
                      </div>
                    ) : (
                      <div className="mb-3 p-2 bg-gray-50 rounded border border-gray-200">
                        <p className="text-xs text-gray-600">No vehicle registered</p>
                      </div>
                    )}

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-xs">
                      {driver.licenseVerified && (
                        <div className="flex items-center gap-1 text-green-600 font-semibold">
                          <FileCheck size={14} />
                          Verified
                        </div>
                      )}
                      {driver.totalJobs > 0 && (
                        <div className="flex items-center gap-1 text-gray-600">
                          <Award size={14} />
                          {driver.totalJobs} jobs
                        </div>
                      )}
                      {driver.rating > 0 && (
                        <div className="text-yellow-600 font-semibold">
                          ⭐ {driver.rating}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="shrink-0">
                    <button
                      onClick={() => navigate(`/company/drivers/${driver.id}`)}
                      className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg font-semibold">No drivers found</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyDriverListPage;
