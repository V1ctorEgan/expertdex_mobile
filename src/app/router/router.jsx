import { createBrowserRouter } from "react-router-dom";
import { USER_ROUTE_PATHS } from "../../constants/appRoutes.js";
import { UserAppLayout } from "../../roles/user/layouts/UserAppLayout.jsx";
import { SplashPage } from "../../roles/user/pages/SplashPage.jsx";
import { UserAuth } from "../../roles/user/pages/UserAuth.jsx";
import { OnboardingPage } from "../../roles/user/pages/OnboardingPage.jsx";
import { OTPVerificationPage } from "../../roles/user/pages/OTPVerificationPage.jsx";
import { OTPVerificationSuccessPage } from "../../roles/user/pages/OTPVerificationSuccessPage.jsx";
import { DashboardPage } from "../../roles/user/pages/DashboardPage.jsx";
import { VehicleSelectionPage } from "../../roles/user/pages/VehicleSelectionPage.jsx";
import { RequestTruckPage } from "../../roles/user/pages/RequestTruckPage.jsx";
import { RequestDetailsPage } from "../../roles/user/pages/RequestDetailsPage.jsx";
import { TrackingPage } from "../../roles/user/pages/TrackingPage.jsx";
import { HistoryPage } from "../../roles/user/pages/HistoryPage.jsx";
import { HistoryDetailsPage } from "../../roles/user/pages/HistoryDetailsPage.jsx";
import { PaymentsPage } from "../../roles/user/pages/PaymentsPage.jsx";
import { ProfilePage } from "../../roles/user/pages/ProfilePage.jsx";
import { EditProfilePage } from "../../roles/user/pages/EditProfilePage.jsx";
import { LocationAccess } from "../../pages/LocationAccess/index.jsx";
import { Home } from "../../pages/Home/index.jsx";
import { RouteSelection } from "../../pages/RouteSelection/index.jsx";
import { VehicleSelection } from "../../pages/VehicleSelection/index.jsx";

/**
 * User routes are fully wired. Driver and company segments reserve URL prefixes
 * in `constants/appRoutes.js` for a later split without reshaping this tree.
 */
export const router = createBrowserRouter([
  {
    path: "/auth/:role",
    element: <UserAuth />,
  },
  {
    path: USER_ROUTE_PATHS.SPLASH,
    element: <SplashPage />,
  },
  {
    path: "/location-access",
    element: <LocationAccess />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/route-selection",
    element: <RouteSelection />,
  },
  {
    path: "/vehicle-selection",
    element: <VehicleSelection />,
  },
  {
    path: "/user",
    element: <UserAppLayout />,
    children: [
      { path: "auth", element: <UserAuth /> },
      { path: "onboarding", element: <OnboardingPage /> },
      { path: "otp-verification", element: <OTPVerificationPage /> },
      { path: "otp-success", element: <OTPVerificationSuccessPage /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "vehicle-selection", element: <VehicleSelectionPage /> },
      { path: "request-truck", element: <RequestTruckPage /> },
      { path: "requests/:requestId", element: <RequestDetailsPage /> },
      { path: "tracking/:shipmentId", element: <TrackingPage /> },
      { path: "history", element: <HistoryPage /> },
      { path: "history/:shipmentId", element: <HistoryDetailsPage /> },
      { path: "payments", element: <PaymentsPage /> },
      { path: "profile", element: <ProfilePage /> },
      { path: "profile/edit", element: <EditProfilePage /> },
    ],
  },
]);
