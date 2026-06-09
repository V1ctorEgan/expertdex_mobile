import { createBrowserRouter } from "react-router-dom";
import { USER_ROUTE_PATHS } from "../../constants/appRoutes.js";
import { UserAppLayout } from "../../roles/user/layouts/UserAppLayout.jsx";
import { SplashPage } from "../../roles/user/pages/SplashPage.jsx";
import { UserAuth } from "../../roles/user/pages/UserAuth.jsx";
import { OnboardingPage } from "../../roles/user/pages/OnboardingPage.jsx";
import { OTPVerificationPage } from "../../roles/user/pages/OTPVerificationPage.jsx";
import { OTPVerificationSuccessPage } from "../../roles/user/pages/OTPVerificationSuccessPage.jsx";
import { DashboardPage } from "../../pages/DashboardPage.jsx";
import { VehicleSelectionPage } from "../../roles/user/pages/VehicleSelectionPage.jsx";
import { RequestTruckPage } from "../../roles/user/pages/RequestTruckPage.jsx";
import { RequestDetailsPage } from "../../roles/user/pages/RequestDetailsPage.jsx";
import { TrackingPage } from "../../roles/user/pages/TrackingPage.jsx";
import { HistoryPage } from "../../roles/user/pages/HistoryPage.jsx";
import { HistoryDetailsPage } from "../../roles/user/pages/HistoryDetailsPage.jsx";
import { Delivery } from "../../roles/user/pages/delivery/Delivery.jsx";
import { UpcomingDeliveryDetails } from "../../roles/user/pages/delivery/upcoming/UpcomingDeliveryDetails.jsx";
import { PastDeliveryDetails } from "../../roles/user/pages/delivery/past/PastDeliveryDetails.jsx";
import { Profile } from "../../roles/user/pages/Profile.jsx";
import { EditProfile } from "../../roles/user/pages/profile/EditProfile.jsx";
import { PersonalInfo } from "../../roles/user/pages/profile/PersonalInfo.jsx";
import { LoginSecurity } from "../../roles/user/pages/profile/LoginSecurity.jsx";
import { DeleteAccount } from "../../roles/user/pages/profile/DeleteAccount.jsx";
import { AccountDeleted } from "../../roles/user/pages/profile/AccountDeleted.jsx";
import { PaymentHistory } from "../../roles/user/pages/PaymentHistory.jsx";
import { TransactionDetails } from "../../roles/user/pages/payments/TransactionDetails.jsx";
// import { ProfilePage } from "../../roles/user/pages/ProfilePage.jsx";
// import { EditProfilePage } from "../../roles/user/pages/EditProfilePage.jsx";
import { DashboardHome } from "../../roles/user/pages/DashboardHome.jsx";
import { RouteSelection } from "../../roles/user/pages/RouteSelection.jsx";
import { VehicleSelection } from "../../roles/user/pages/VehicleSelection.jsx";
import { AuthenticationLoading } from "../../roles/user/pages/AuthenticationLoading.jsx";
import { ConfirmOrder } from "../../roles/user/pages/ConfirmOrder.jsx";
import { PaymentSuccess } from "../../roles/user/pages/PaymentSuccess.jsx";
import { TestMap } from "../../roles/user/pages/TestMap.jsx";
import { DriverRegisterPersonal } from "../../roles/driver/pages/DriverRegisterPersonal.jsx";
import { DriverRegisterVehicle } from "../../roles/driver/pages/DriverRegisterVehicle.jsx";
import { DriverRegisterDocuments } from "../../roles/driver/pages/DriverRegisterDocuments.jsx";
import { DriverOTPVerification } from "../../roles/driver/pages/DriverOTPVerification.jsx";
import { DriverAuthEntry } from "../../roles/driver/pages/DriverAuthEntry.jsx";
import { DriverAuthProcessing } from "../../roles/driver/pages/DriverAuthProcessing.jsx";
import { DriverAppLayout } from "../../roles/driver/layouts/DriverAppLayout.jsx";
import { DriverDashboardHome } from "../../roles/driver/pages/DriverDashboardHome.jsx";
import { DriverActivityPage } from "../../roles/driver/pages/DriverActivityPage.jsx";
import { CompanyAuthEntry } from "../../roles/company/pages/CompanyAuthEntry.jsx";
import { CompanyRegisterEnterprise } from "../../roles/company/pages/CompanyRegisterEnterprise.jsx";
import { CompanyOTPVerification } from "../../roles/company/pages/CompanyOTPVerification.jsx";
import { CompanyLayout } from "../../roles/company/layouts/CompanyLayout.jsx";
import { CompanyDashboardHome } from "../../roles/company/pages/CompanyDashboardHome.jsx";
import { CompanyFleet } from "../../roles/company/pages/CompanyFleet.jsx";
import { CompanyDrivers } from "../../roles/company/pages/CompanyDrivers.jsx";
import { CompanyDriverDetails } from "../../roles/company/pages/CompanyDriverDetails.jsx";
import { CompanyPayDriver } from "../../roles/company/pages/CompanyPayDriver.jsx";
import { CompanyTracking } from "../../roles/company/pages/CompanyTracking.jsx";
import { CompanyDeliveries } from "../../roles/company/pages/CompanyDeliveries.jsx";
import { CompanyDeliveryDetails } from "../../roles/company/pages/CompanyDeliveryDetails.jsx";
import { CompanyPayments } from "../../roles/company/pages/CompanyPayments.jsx";
import { CompanyReports } from "../../roles/company/pages/CompanyReports.jsx";
import { CompanySettings } from "../../roles/company/pages/CompanySettings.jsx";
import { CompanyVehicles } from "../../roles/company/pages/CompanyVehicles.jsx";
import { DriverActivityActivePage } from "../../roles/driver/pages/DriverActivityActivePage.jsx";
import { DriverActivityCompletedPage } from "../../roles/driver/pages/DriverActivityCompletedPage.jsx";
import { DriverDeliveryDetailsPage } from "../../roles/driver/pages/DriverDeliveryDetailsPage.jsx";
import { DriverEarningsPage } from "../../roles/driver/pages/DriverEarningsPage.jsx";
import { DriverWalletPage } from "../../roles/driver/pages/DriverWalletPage.jsx";
import { DriverVehicleManagementPage } from "../../roles/driver/pages/DriverVehicleManagementPage.jsx";
import { DriverProfilePage } from "../../roles/driver/pages/DriverProfilePage.jsx";
import { DRIVER_ROUTE_PATHS, COMPANY_ROUTE_PATHS } from "../../constants/appRoutes.js";

/**
 * User routes are fully wired. Driver and company segments reserve URL prefixes
 * in `constants/appRoutes.js` for a later split without reshaping this tree.
 */
export const router = createBrowserRouter([
  {
    path: "/auth/:role",
    element: <UserAuth />,
  },

{ path: "/test-map", element: <TestMap /> },

// Then visit: http://localhost:5173/test-map
  {
    path: USER_ROUTE_PATHS.SPLASH,
    element: <SplashPage />,
  },
  {
    path: USER_ROUTE_PATHS.LOGIN,
    element: <UserAuth />,
  },
  {
    path: "/driver/auth",
    element: <DriverAuthEntry />,
  },
  {
    path: COMPANY_ROUTE_PATHS.AUTH,
    element: <CompanyAuthEntry />,
  },
  {
    path: COMPANY_ROUTE_PATHS.REGISTER,
    element: <CompanyRegisterEnterprise />,
  },
  {
    path: COMPANY_ROUTE_PATHS.OTP,
    element: <CompanyOTPVerification />,
  },
  {
    path: "/company",
    element: <CompanyLayout />,
    children: [
      { index: true, element: <CompanyDashboardHome /> },
      { path: "dashboard", element: <CompanyDashboardHome /> },
      { path: "vehicles", element: <CompanyVehicles /> },
      { path: "fleet", element: <CompanyFleet /> },
      { path: "drivers", element: <CompanyDrivers /> },
      { path: "drivers/:id", element: <CompanyDriverDetails /> },
      { path: "drivers/:id/pay", element: <CompanyPayDriver /> },
      { path: "tracking", element: <CompanyTracking /> },
      { path: "deliveries", element: <CompanyDeliveries /> },
      { path: "deliveries/:id", element: <CompanyDeliveryDetails /> },
      { path: "payments", element: <CompanyPayments /> },
      { path: "reports", element: <CompanyReports /> },
      { path: "settings", element: <CompanySettings /> },
    ],
  },
  {
    path: DRIVER_ROUTE_PATHS.REGISTER_PERSONAL,
    element: <DriverRegisterPersonal />,
  },
  {
    path: DRIVER_ROUTE_PATHS.REGISTER_VEHICLE,
    element: <DriverRegisterVehicle />,
  },
  {
    path: DRIVER_ROUTE_PATHS.REGISTER_DOCUMENTS,
    element: <DriverRegisterDocuments />,
  },
  {
    path: DRIVER_ROUTE_PATHS.OTP_VERIFICATION,
    element: <DriverOTPVerification />,
  },
  {
    path: DRIVER_ROUTE_PATHS.AUTH_PROCESSING,
    element: <DriverAuthProcessing />,
  },
  // {
  //   path: "/location-access",
  //   element: <LocationAccess />,
  // },
  // {
  //   path: "/home",
  //   element: <Home />,
  // },
  {
    path: "/route-selection",
    element: <RouteSelection />,
  },
  {
    path: "/vehicle-selection",
    element: <VehicleSelection />,
  },
  {
    path: "/authentication-loading",
    element: <AuthenticationLoading />,
  },
  {
    path: "/confirm-order",
    element: <ConfirmOrder />,
  },
  {
    path: "/payment-success",
    element: <PaymentSuccess />,
  },
  {
    path: "/user",
    element: <UserAppLayout />,
    children: [
      { path: "auth", element: <UserAuth /> },
      { path: "onboarding", element: <OnboardingPage /> },
      { path: "otp-verification", element: <OTPVerificationPage /> },
      { path: "otp-success", element: <OTPVerificationSuccessPage /> },
      { path: "dashboard", element: <DashboardHome /> },
      { path: "vehicle-selection", element: <VehicleSelection /> },

      // i should check out and delete the vehicle selection page and component if not needed anymore, since we have a new one now
      { path: "vehicle", element: <VehicleSelectionPage/> },
     
      { path: "request-truck", element: <RequestTruckPage /> },
      { path: "requests/:requestId", element: <RequestDetailsPage /> },
      { path: "tracking/:shipmentId", element: <TrackingPage /> },
      { path: "history", element: <HistoryPage /> },
      { path: "history/:shipmentId", element: <HistoryDetailsPage /> },
      { path: "delivery", element: <Delivery /> },
      { path: "delivery/upcoming/:id", element: <UpcomingDeliveryDetails /> },
      { path: "delivery/past/:id", element: <PastDeliveryDetails /> },
      { path: "profile", element: <Profile /> },
      { path: "profile/edit", element: <EditProfile /> },
      { path: "profile/personal-info", element: <PersonalInfo /> },
      { path: "profile/login-security", element: <LoginSecurity /> },
      { path: "profile/delete-account", element: <DeleteAccount /> },
      { path: "profile/account-deleted", element: <AccountDeleted /> },
      { path: "payments", element: <PaymentHistory /> },
      { path: "payments/:transactionId", element: <TransactionDetails /> },
      // { path: "profile", element: <ProfilePage /> },
      // { path: "profile/edit", element: <EditProfilePage /> },
    ],
  },
  {
    path: "/driver",
    element: <DriverAppLayout />,
    children: [
      { path: "dashboard", element: <DriverDashboardHome /> },
      { path: "activity", element: <DriverActivityPage /> },
      { path: "activity/active", element: <DriverActivityActivePage /> },
      { path: "activity/completed", element: <DriverActivityCompletedPage /> },
      { path: "activity/:id", element: <DriverDeliveryDetailsPage /> },
      { path: "earnings", element: <DriverEarningsPage /> },
      { path: "wallet", element: <DriverWalletPage /> },
      { path: "vehicle", element: <DriverVehicleManagementPage /> },
      { path: "profile", element: <DriverProfilePage /> },
    ],
  },
]);
