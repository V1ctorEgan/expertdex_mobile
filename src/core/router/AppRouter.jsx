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

// Driver Dashboard Pages
import {
  DashboardPage,
  JobRequestPage,
  WithdrawPage,
  ProfilePage,
  DriverLoginPage,
  DriverSettingsPage,
} from '../../features/driver-dashboard/pages';
import ProfileEditPage from '../../features/driver-dashboard/pages/ProfileEditPage';
import MainDashboard from '../../features/driver-dashboard/pages/MainDashboard';

// Company Dashboard Pages
import CompanyOnboarding from '../../features/company/pages/CompanyOnboarding';
import CompanyOnboardingStep2 from '../../features/company/pages/CompanyOnboardingStep2';
import CompanyMainDashboard from '../../features/company/pages/CompanyMainDashboard';
import CompanyVehiclesPage from '../../features/company/pages/CompanyVehiclesPage';
import CompanyAddVehiclePage from '../../features/company/pages/CompanyAddVehiclePage';
import CompanyAssignVehiclePage from '../../features/company/pages/CompanyAssignVehiclePage';
import CompanyVehicleOverviewPage from '../../features/company/pages/CompanyVehicleOverviewPage';
import CompanyDriversPage from '../../features/company/pages/CompanyDriversPage';
import CompanyInviteDriverPage from '../../features/company/pages/CompanyInviteDriverPage';
import CompanyDriverListPage from '../../features/company/pages/CompanyDriverListPage';
import CompanyDriverProfilePage from '../../features/company/pages/CompanyDriverProfilePage';
import CompanyRemoveDriverPage from '../../features/company/pages/CompanyRemoveDriverPage';
import CompanyJobsPage from '../../features/company/pages/CompanyJobsPage';
import CompanyWalletPage from '../../features/company/pages/CompanyWalletPage';
import CompanyPayDriverPage from '../../features/company/pages/CompanyPayDriverPage';
import CompanySettingsPage from '../../features/company/pages/CompanySettingsPage';
import CompanyProfileEditPage from '../../features/company/pages/CompanyProfileEditPage';

// Provider Dashboard Pages
import { ProviderDashboard } from '../../features/provider';

// helper that checks localStorage flag per-current-user
const hasCompletedOnboarding = () => {
  try {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user.id) {
        return localStorage.getItem(`onboardingComplete_${user.id}`) === 'true';
      }
    }
  } catch {
    // ignore parse errors
  }
  return localStorage.getItem('onboardingComplete') === 'true';
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, userType } = useSelector((state) => state.auth);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // if authenticated but onboarding not done, redirect to onboarding flow
  if (!hasCompletedOnboarding()) {
    if (userType === 'driver') {
      return <Navigate to="/onboarding/driversignup" replace />;
    }
    if (userType === 'company') {
      return <Navigate to="/company/onboarding" replace />;
    }
    // default to driver onboarding
    return <Navigate to="/onboarding/driversignup" replace />;
  }

  return children;
};

// Public Route Component (redirect if already logged in)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, userType } = useSelector((state) => state.auth);
  
  // if onboarding has been completed and user is not logged in, send to login
  if (!isAuthenticated && hasCompletedOnboarding()) {
    return <Navigate to="/login" replace />;
  }

  if (isAuthenticated) {
    // also if login occurs but onboarding still pending, send to onboarding
    if (!hasCompletedOnboarding()) {
      if (userType === 'driver') {
        return <Navigate to="/onboarding/driversignup" replace />;
      }
      if (userType === 'company') {
        return <Navigate to="/company/onboarding" replace />;
      }
      return <Navigate to="/onboarding/driversignup" replace />;
    }

    // Redirect based on user type when fully onboarded
    if (userType === 'user' || userType === 'customer') {
      return <Navigate to="/booking" replace />;
    } else if (userType === 'driver') {
      return <Navigate to="/driver/dashboard" replace />;
    } else if (userType === 'company') {
      return <Navigate to="/company/dashboard" replace />;
    } else {
      // fallback for any other provider types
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
            // <PublicRoute>
              <PersonalDetailsPage />
            // </PublicRoute>
          } 
        />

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
            // <ProtectedRoute>
              <BookingHomePage />
            // </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/route" 
          element={
            // <ProtectedRoute>
              <RouteSelectionPage />
            // </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/location-picker" 
          element={
            // <ProtectedRoute>
              <LocationPickerPage />
            // </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/details" 
          element={
            // <ProtectedRoute>
              <BookingDetailsPage />
            // </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/success" 
          element={
            // <ProtectedRoute>
              <BookingSuccessPage />
            // </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/vehicle-selection" 
          element={
            // <ProtectedRoute>
              <VehicleSelectionPage />
            // </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/location-permission" 
          element={
            // <ProtectedRoute>
              <LocationPermissionPage />
            // </ProtectedRoute>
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
        
        {/* Driver Dashboard Routes - Protected */}
        {/* <Route 
          path="/driver/login" 
          element={<DriverLoginPage />}
        /> */}
        <Route 
          path="/driver/dashboard" 
          element={
            // <ProtectedRoute>
              <MainDashboard />
            // </ProtectedRoute>
          } 
        />
        <Route 
          path="/driver/jobs" 
          element={
            // <ProtectedRoute>
              <JobRequestPage />
            // </ProtectedRoute>
          } 
        />
        <Route 
          path="/driver/earnings" 
          element={
            // <ProtectedRoute>
              <DashboardPage/>
            // </ProtectedRoute>
          } 
        />
        <Route 
          path="/driver/withdraw" 
          element={
            // <ProtectedRoute>
              <WithdrawPage />
            // </ProtectedRoute>
          } 
        />
        <Route 
          path="/driver/profile" 
          element={
            // <ProtectedRoute>
              <ProfilePage />
            // </ProtectedRoute>
          } 
        />

        <Route 
          path="/driver/profile/edit" 
          element={
            // <ProtectedRoute>
              <ProfileEditPage />
            // </ProtectedRoute>
          } 
        />

        <Route 
          path="/driver/profile/settings" 
          element={
            // <ProtectedRoute>
              <DriverSettingsPage />
            // </ProtectedRoute>
          } 
        />
        <Route 
          path="/company/onboarding" 
          element={
            <PublicRoute>
              <CompanyOnboarding />
            </PublicRoute>
          } 
        />
        <Route 
          path="/company/onboarding/step2" 
          element={
            <PublicRoute>
              <CompanyOnboardingStep2 />
            </PublicRoute>
          } 
        />

        {/* Company Dashboard Routes - Protected */}
        <Route 
          path="/company/dashboard" 
          element={
            <CompanyMainDashboard />
          } 
        />
        <Route 
          path="/company/vehicles" 
          element={
            <CompanyVehiclesPage />
          } 
        />
        <Route 
          path="/company/vehicles/add" 
          element={
            <CompanyAddVehiclePage />
          } 
        />
        <Route 
          path="/company/vehicles/assign" 
          element={
            <CompanyAssignVehiclePage />
          } 
        />
        <Route 
          path="/company/vehicles/overview" 
          element={
            <CompanyVehicleOverviewPage />
          } 
        />
        <Route 
          path="/company/drivers" 
          element={
            <CompanyDriversPage />
          } 
        />
        <Route 
          path="/company/drivers/invite" 
          element={
            <CompanyInviteDriverPage />
          } 
        />
        <Route 
          path="/company/drivers/list" 
          element={
            <CompanyDriverListPage />
          } 
        />
        <Route 
          path="/company/drivers/profile/:driverId" 
          element={
            <CompanyDriverProfilePage />
          } 
        />
        <Route 
          path="/company/drivers/remove" 
          element={
            <CompanyRemoveDriverPage />
          } 
        />
        <Route 
          path="/company/jobs" 
          element={
            <CompanyJobsPage />
          } 
        />
        <Route 
          path="/company/wallet" 
          element={
            <CompanyWalletPage />
          } 
        />
        <Route 
          path="/company/wallet/pay-driver" 
          element={
            <CompanyPayDriverPage />
          } 
        />
        <Route 
          path="/company/settings" 
          element={
            <CompanySettingsPage />
          } 
        />
        <Route 
          path="/company/profile/edit" 
          element={
            <CompanyProfileEditPage />
          } 
        />
        <Route 
          path="/provider/dashboard" 
          element={
            // <ProtectedRoute>
              <ProviderDashboard />
            // </ProtectedRoute>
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