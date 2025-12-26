import React, { useState } from 'react';
import { useAppDispatch } from '../shared/hooks/useAppDispatch';
import { useAuth, useBooking, useProvider } from '../shared/hooks/useStoreSelectors';
import { login } from '../features/auth/store/authSlice';
import { createBooking, calculatePrice } from '../features/booking/store/bookingSlice';
import { fetchVehicles, fetchJobs } from '../features/provider/store/providerSlice';

function TestServices() {
  const dispatch = useAppDispatch();
  
  // Use custom selector hooks
  const { user, isAuthenticated } = useAuth();
  const { priceEstimate } = useBooking();
  const { vehicles, jobs } = useProvider();
  
  const [testResults, setTestResults] = useState([]);

  const addResult = (test, success, data) => {
    setTestResults(prev => [...prev, { 
      test, 
      success, 
      data, 
      time: new Date().toLocaleTimeString() 
    }]);
  };

  const testLogin = async () => {
    try {
      await dispatch(login({ 
        email: 'customer@expertdex.com', 
        password: 'password123' 
      })).unwrap();
      addResult('Login', true, 'Successfully logged in');
    } catch (error) {
      addResult('Login', false, error);
    }
  };

  const testPriceEstimate = async () => {
    try {
      const result = await dispatch(calculatePrice({ 
        distance: 10, 
        vehicleType: 'van' 
      })).unwrap();
      addResult('Price Estimate', true, result);
    } catch (error) {
      addResult('Price Estimate', false, error);
    }
  };

  const testCreateBooking = async () => {
    try {
      const result = await dispatch(createBooking({
        pickupLocation: {
          address: '15 Marina Road, Lagos Island',
          coordinates: { lat: 6.4281, lng: 3.4219 },
        },
        dropoffLocation: {
          address: '45 Admiralty Way, Lekki Phase 1',
          coordinates: { lat: 6.4474, lng: 3.4700 },
        },
        vehicleType: 'van',
        distance: 12.5,
        estimatedPrice: 3875,
        itemDescription: 'Test item',
        recipientName: 'Test Recipient',
        recipientPhone: '+234 803 456 7890',
        scheduledDate: new Date().toISOString(),
        paymentMethod: 'card',
      })).unwrap();
      addResult('Create Booking', true, result);
    } catch (error) {
      addResult('Create Booking', false, error);
    }
  };

  const testFetchVehicles = async () => {
    try {
      const result = await dispatch(fetchVehicles()).unwrap();
      addResult('Fetch Vehicles', true, `Found ${result.length} vehicles`);
    } catch (error) {
      addResult('Fetch Vehicles', false, error);
    }
  };

  const testFetchJobs = async () => {
    try {
      const result = await dispatch(fetchJobs()).unwrap();
      addResult('Fetch Jobs', true, `Found ${result.length} jobs`);
    } catch (error) {
      addResult('Fetch Jobs', false, error);
    }
  };

  return (
    <div className="container-custom py-8">
      <h1 className="text-3xl font-bold mb-6">Service Layer Testing</h1>
      
      {isAuthenticated && (
        <div className="card mb-6">
          <h3 className="text-lg font-semibold mb-2">Current User</h3>
          <p>Name: {user?.firstName} {user?.lastName}</p>
          <p>Email: {user?.email}</p>
          <p>Type: {user?.userType}</p>
        </div>
      )}

      <div className="card mb-6">
        <h3 className="text-lg font-semibold mb-4">Test Actions</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={testLogin} className="btn-primary">
            Test Login
          </button>
          <button onClick={testPriceEstimate} className="btn-secondary">
            Test Price Estimate
          </button>
          <button onClick={testCreateBooking} className="btn-secondary">
            Test Create Booking
          </button>
          <button onClick={testFetchVehicles} className="btn-secondary">
            Test Fetch Vehicles
          </button>
          <button onClick={testFetchJobs} className="btn-secondary">
            Test Fetch Jobs
          </button>
          <button 
            onClick={() => setTestResults([])} 
            className="btn-ghost"
          >
            Clear Results
          </button>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Test Results</h3>
        {testResults.length === 0 ? (
          <p className="text-secondary-500">No tests run yet</p>
        ) : (
          <div className="space-y-3">
            {testResults.map((result, index) => (
              <div 
                key={index} 
                className={`p-4 rounded-lg ${
                  result.success ? 'bg-success-50' : 'bg-error-50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold">{result.test}</h4>
                  <span className="text-xs text-secondary-500">{result.time}</span>
                </div>
                <p className={`text-sm ${
                  result.success ? 'text-success-700' : 'text-error-700'
                }`}>
                  {result.success ? '✓ Success' : '✗ Failed'}
                </p>
                <pre className="mt-2 text-xs bg-white p-2 rounded overflow-auto max-h-40">
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Display current state */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="card">
          <h4 className="font-semibold mb-2">Vehicles ({vehicles.length})</h4>
          <div className="text-sm text-secondary-600">
            {vehicles.length > 0 ? (
              <ul className="space-y-1">
                {vehicles.map(v => (
                  <li key={v.id}>{v.name} - {v.plateNumber}</li>
                ))}
              </ul>
            ) : (
              <p>No vehicles loaded</p>
            )}
          </div>
        </div>

        <div className="card">
          <h4 className="font-semibold mb-2">Jobs ({jobs.length})</h4>
          <div className="text-sm text-secondary-600">
            {jobs.length > 0 ? (
              <ul className="space-y-1">
                {jobs.map(j => (
                  <li key={j.id}>₦{j.price} - {j.status}</li>
                ))}
              </ul>
            ) : (
              <p>No jobs loaded</p>
            )}
          </div>
        </div>

        {priceEstimate && (
          <div className="card md:col-span-2">
            <h4 className="font-semibold mb-2">Latest Price Estimate</h4>
            <div className="text-sm">
              <p>Vehicle: {priceEstimate.vehicleType}</p>
              <p>Distance: {priceEstimate.distance} km</p>
              <p>Base Price: ₦{priceEstimate.basePrice}</p>
              <p className="font-bold">Total: ₦{priceEstimate.estimatedPrice}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TestServices;