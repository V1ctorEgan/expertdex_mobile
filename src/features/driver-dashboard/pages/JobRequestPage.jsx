import React, { useEffect, useState } from "react";
import { ArrowLeft, MapPin, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobs, acceptJob } from "../../provider/store/providerSlice";
import BottomNavigation from "../components/BottomNavigation";
import GoogleMap from "../../../shared/components/Map/GoogleMap";

const JobRequestPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { jobs, isLoading, error } = useSelector((state) => state.provider);
  const [acceptedJob, setAcceptedJob] = useState(null);
  const [showMap, setShowMap] = useState(false);

  // useEffect(() => {
  //   dispatch(fetchJobs());
  // }, [dispatch]);

  const handleAccept = async (jobId) => {
    try {
      const resultAction = await dispatch(acceptJob(jobId));
      if (acceptJob.fulfilled.match(resultAction)) {
        setAcceptedJob(resultAction.payload);
        setShowMap(true);
      }
    } catch (e) {
      // error handled by redux
    }
  };

  // Optionally implement decline logic if backend supports it
  const handleDecline = (jobId) => {
    // Implement decline logic if needed
    navigate("/driver/dashboard");
  };

  return (
    <div className="min-h-screen w-screen bg-white pb-32 px-6 py-6">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors mr-4"
        >
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Job Requests</h1>
      </div>

      {/* Loading/Error States */}
      {isLoading && <div className="text-center text-gray-500">Loading...</div>}
      {error && <div className="text-center text-red-500">{error}</div>}

      {/* Accepted Job Map */}
      {showMap && acceptedJob && (
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-2">Pickup Location Map</h2>
          {/* Replace with actual map component */}
          <GoogleMap />
        </div>
      )}

      {/* Job List */}
      {!isLoading && (!jobs || jobs.length === 0) && (
        <div className="text-center text-gray-500">No job requests available.</div>
      )}
      <div>
        {jobs && jobs.map((job, index) => (
          <div key={job.id || index} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm mb-6">
            {/* Company Info */}
            <div className="mb-6 pb-6 border-b border-gray-200 ">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {job.companyName || 'No company info'}
              </h2>
              <div className="flex gap-4">
                <div className="flex-1">
                  <p className="text-xs text-gray-500 font-medium mb-1">Earnings Estimate</p>
                  <p className="text-lg font-bold text-gray-900">{job.percentageEstimate ? `${job.percentageEstimate}%` : 'No information available'}</p>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 font-medium mb-1">Vehicle Type</p>
                  <p className="text-lg font-bold text-gray-900">{job.vehicleType || 'No information available'}</p>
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
                  <p className="text-sm font-semibold text-gray-900">{job.pickupLocation?.address || 'No information available'}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-red-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Dropoff</p>
                  <p className="text-sm font-semibold text-gray-900">{job.dropoffLocation?.address || 'No information available'}</p>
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
                <p className="text-lg font-bold text-gray-900">{job.estimatedTime || 'No information available'}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={16} className="text-gray-600" />
                  <p className="text-xs text-gray-500 font-medium">Distance</p>
                </div>
                <p className="text-lg font-bold text-gray-900">{job.distance || 'No information available'}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-4">
              <button
                onClick={() => handleDecline(job.id)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-colors"
              >
                Decline
              </button>
              <button
                onClick={() => handleAccept(job.id)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors"
              >
                Accept
              </button>
            </div>
          </div>
        ))}
      </div>

      <BottomNavigation />
    </div>
  );
};

export default JobRequestPage;
