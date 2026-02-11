import React, { useState } from "react";
import { ArrowLeft, MapPin, Clock, DollarSign } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation";

const JobRequestPage = () => {
  const navigate = useNavigate();
  const [jobRequest, setJobRequest] = useState({
    companyName: "Twaq",
    percentageEstimate: "30–35%",
    vehicleType: "Mini Van",
    pickupLocation: "123 Main St, Lagos",
    dropoffLocation: "456 Business Ave, Lagos",
    estimatedTime: "25 mins",
    distance: "12 km",
  });

  const [response, setResponse] = useState(null);

  const handleAccept = () => {
    setResponse("accepted");
    // API call to accept job
    console.log("Job accepted:", jobRequest);
    setTimeout(() => {
      navigate("/driver/dashboard");
    }, 1500);
  };

  const handleDecline = () => {
    setResponse("declined");
    // API call to decline job
    console.log("Job declined:", jobRequest);
    setTimeout(() => {
      navigate("/driver/jobs");
    }, 1500);
  };

  return (
    <div className="min-h-screen w-screen border-10 border-red bg-white pb-32 px-6 py-6">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors mr-4"
        >
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Job Request</h1>
      </div>

      {/* Response Message */}
      {response && (
        <div
          className={`mb-6 p-4 rounded-lg ${
            response === "accepted"
              ? "bg-green-50 border border-green-200"
              : "bg-red-50 border border-red-200"
          }`}
        >
          <p
            className={`font-semibold ${
              response === "accepted"
                ? "text-green-700"
                : "text-red-700"
            }`}
          >
            {response === "accepted"
              ? "✓ Job accepted! Redirecting..."
              : "✗ Job declined. Redirecting..."}
          </p>
        </div>
      )}

      {/* Job Details Card */}
      <div className="bg-white rounded-2xl  p-6 border border-gray-200 shadow-sm mb-6">
        {/* Company Info */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {jobRequest.companyName}
          </h2>
          <div className="flex gap-4">
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-medium mb-1">
                Earnings Estimate
              </p>
              <p className="text-lg font-bold text-gray-900">
                {jobRequest.percentageEstimate}%
              </p>
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-medium mb-1">
                Vehicle Type
              </p>
              <p className="text-lg font-bold text-gray-900">
                {jobRequest.vehicleType}
              </p>
            </div>
          </div>
        </div>

        {/* Route Details */}
        <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
              <MapPin size={18} className="text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Pickup</p>
              <p className="text-sm font-semibold text-gray-900">
                {jobRequest.pickupLocation}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center shrink-0">
              <MapPin size={18} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Dropoff</p>
              <p className="text-sm font-semibold text-gray-900">
                {jobRequest.dropoffLocation}
              </p>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={16} className="text-gray-600" />
              <p className="text-xs text-gray-500 font-medium">Est. Time</p>
            </div>
            <p className="text-lg font-bold text-gray-900">
              {jobRequest.estimatedTime}
            </p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <MapPin size={16} className="text-gray-600" />
              <p className="text-xs text-gray-500 font-medium">Distance</p>
            </div>
            <p className="text-lg font-bold text-gray-900">
              {jobRequest.distance}
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-24 left-6 right-6 max-w-md mx-auto flex gap-3">
        <button
          onClick={handleDecline}
          disabled={response !== null}
          className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-bold py-4 rounded-xl transition-colors"
        >
          Decline
        </button>
        <button
          onClick={handleAccept}
          disabled={response !== null}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-4 rounded-xl transition-colors"
        >
          Accept
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};

export default JobRequestPage;
