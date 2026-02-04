import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Onboarding Pages
import RoleSelectionPage from '../../features/onboarding/pages/RoleSelectionPage';
import PersonalDetailsPage from '../../features/onboarding/pages/PersonalDetailsPage';

// Booking Pages
import BookingHomePage from '../../features/booking/pages/BookingHomePage';
import RouteSelectionPage from '../../features/booking/pages/RouteSelectionPage';
import LocationPickerPage from '../../features/booking/pages/LocationPickerPagey';
import BookingDetailsPage from '../../features/booking/pages/BookingDetailsPage';
import BookingSuccessPage from '../../features/booking/pages/BookingSuccessPage';
import VehicleSelectionPage from '../../features/booking/pages/VehicleSelectionPage';
import VehicleDetailsPage from '../../features/booking/pages/VehicleDetailsPage'; 
import VehicleConfirmationPage from '../../features/booking/pages/VehicleConfirmationPage';
import PaymentPage from '../../features/booking/pages/PaymentPage';
import PackageDetailsPage from '../../features/booking/pages/PackageDetailsPage';
import RecipientInfoPage from '../../features/booking/pages/RecipientInfoPage';
import LocationPermissionPage from '../../features/booking/pages/LocationPermissionPage';

// Tracking Pages
import TrackingPage from '../../features/tracking/TrackingPage';

// Auth Pages
import LoginPage from '../../features/auth/pages/LoginPage';

import AuthenticationPage from '../../features/booking/pages/AuthenticationPage';

// Payment Pages
// import ConfirmOrderPage from '../../features/payment/pages/ConfirmOrderPage';
import Driversignup from '../../features/onboarding/pages/driver/Driversignup';

// Temporary placeholder components
const Dashboard = () => <div className="p-8">Dashboard - Coming Soon</div>;
const ProviderDashboard = () => <div className="p-8">Provider Dashboard - Coming Soon</div>;

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Public Route Component (redirect if already logged in)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, userType } = useSelector((state) => state.auth);
  
  if (isAuthenticated) {
    // Redirect based on user type
    if (userType === 'user' || userType === 'customer') {
      return <Navigate to="/booking" replace />;
    } else {
      return <Navigate to="/provider/dashboard" replace />;
    }
  }
  
  return children;
};

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          } 
        />
        
        {/* Onboarding Routes */}
        <Route 
          path="/onboarding" 
          element={
            <PublicRoute>
              <RoleSelectionPage />
            </PublicRoute>
          } 
        />
        <Route 
          path="/onboarding/details" 
          element={
            <PublicRoute>
              <PersonalDetailsPage />
            </PublicRoute>
          } 
        />

        {/* this is where i am starting my edit of the drivers route .  */}


        <Route 
          path="/onboarding/driversignup" 
          element={
            <PublicRoute>
              <Driversignup/>
           </PublicRoute>
          } 
        />

        
        {/* Booking Routes - Protected (Customer) */}
        <Route 
          path="/booking" 
          element={
            <ProtectedRoute>
              <BookingHomePage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/route" 
          element={
            <ProtectedRoute>
              <RouteSelectionPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/location-picker" 
          element={
            <ProtectedRoute>
              <LocationPickerPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/details" 
          element={
            <ProtectedRoute>
              <BookingDetailsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/success" 
          element={
            <ProtectedRoute>
              <BookingSuccessPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/vehicle-selection" 
          element={
            <ProtectedRoute>
              <VehicleSelectionPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/location-permission" 
          element={
            <ProtectedRoute>
              <LocationPermissionPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/vehicle-details" 
          element={
            <ProtectedRoute>
              <VehicleDetailsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/vehicle-confirmation" 
          element={
            <ProtectedRoute>
              <VehicleConfirmationPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/authentication" 
          element={
            <ProtectedRoute>
              <AuthenticationPage />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/booking/payment" 
          element={
            <ProtectedRoute>
              <PaymentPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/package-details" 
          element={
            <ProtectedRoute>
              <PackageDetailsPage />
            </ProtectedRoute>
          } 
        />
<Route 
          path="/booking/track/:id" 
          element={
            <ProtectedRoute>
              <TrackingPage />
            </ProtectedRoute>
          } />

        <Route 
          path="/booking/recipient-info" 
          element={
            <ProtectedRoute>
              <RecipientInfoPage />
            </ProtectedRoute>
          } 
        />
        {/* Dashboard Routes */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <BookingHomePage />
            </ProtectedRoute>
          } 
        />
        {/* Tracking Routes*/}
        <Route 
          path="/booking/track/:id" 
          element={
            <ProtectedRoute>
              <TrackingPage />
            </ProtectedRoute>
          } 
/>
        
        {/* Protected Routes - Provider */}
        <Route 
          path="/provider/dashboard" 
          element={
            <ProtectedRoute>
              <ProviderDashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* Default Route */}
        <Route path="/" element={<Navigate to="/onboarding" replace />} />
        
        {/* 404 Route */}
        <Route 
          path="*" 
          element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
                <p className="text-gray-600">Page not found</p>
              </div>
            </div>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;