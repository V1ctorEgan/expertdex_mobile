# FindHaul Clean Structure Report

---

## ACTIVE PAGES — USER SIDE

| Page Name | File Path | Route Path | UI Description | Loading States | Error Handling | Dark Mode |
|-----------|-----------|------------|----------------|----------------|----------------|-----------|
| Splash Screen | `src/roles/user/pages/SplashPage.jsx` | `/` | Logo centered with Lottie animation, auto-navigates to auth after 7s | YES (Lottie animation) | NO | NO |
| User Auth / Role Selection | `src/roles/user/pages/UserAuth.jsx` | `/auth/:role`, `/login`, `/user/auth` | Role cards (User/Driver/Company), login/signup tabs for user role | NO | NO | NO |
| Onboarding Page | `src/roles/user/pages/OnboardingPage.jsx` | `/user/onboarding` | Swipeable onboarding slides | NO | NO | NO |
| OTP Verification Page | `src/roles/user/pages/OTPVerificationPage.jsx` | `/user/otp-verification` | 6-digit OTP input, resend button | NO | NO | NO |
| OTP Verification Success Page | `src/roles/user/pages/OTPVerificationSuccessPage.jsx` | `/user/otp-success` | Success UI with Lottie animation | YES (Lottie) | NO | NO |
| Dashboard Home | `src/roles/user/pages/DashboardHome.jsx` | `/user/dashboard` | Full-screen Google Map, location access overlay, where-to bottom sheet | YES (map loader Lottie) | YES (map error state) | NO |
| Route Selection Page | `src/roles/user/pages/RouteSelection.jsx` | `/route-selection` | Route confirmation UI, map with directions | NO | NO | NO |
| Vehicle Selection Page | `src/roles/user/pages/VehicleSelection.jsx` | `/vehicle-selection` | 6 vehicle category cards | NO | NO | NO |
| Vehicle Selection Page (Alternative) | `src/roles/user/pages/VehicleSelectionPage.jsx` | `/user/vehicle` | Alternative vehicle selection UI | NO | NO | NO |
| Authentication Loading | `src/roles/user/pages/AuthenticationLoading.jsx` | `/authentication-loading` | Loading screen | YES | NO | NO |
| Confirm Order | `src/roles/user/pages/ConfirmOrder.jsx` | `/confirm-order` | Order summary, price breakdown toggle | NO | NO | NO |
| Payment Success | `src/roles/user/pages/PaymentSuccess.jsx` | `/payment-success` | Payment success UI | YES | NO | NO |
| Test Map | `src/roles/user/pages/TestMap.jsx` | `/test-map` | Map test page | NO | NO | NO |
| Request Truck Page | `src/roles/user/pages/RequestTruckPage.jsx` | `/user/request-truck` | Request form UI | NO | NO | NO |
| Request Details Page | `src/roles/user/pages/RequestDetailsPage.jsx` | `/user/requests/:requestId` | Request details UI | NO | NO | NO |
| Tracking Page | `src/roles/user/pages/TrackingPage.jsx` | `/user/tracking/:shipmentId` | Live tracking UI | NO | NO | NO |
| History Page | `src/roles/user/pages/HistoryPage.jsx` | `/user/history` | Delivery history list | NO | NO | NO |
| History Details Page | `src/roles/user/pages/HistoryDetailsPage.jsx` | `/user/history/:shipmentId` | Delivery details UI | NO | NO | NO |
| Deliveries Page | `src/roles/user/pages/delivery/Delivery.jsx` | `/user/delivery` | Deliveries list with tabs | NO | NO | NO |
| Upcoming Delivery Details | `src/roles/user/pages/delivery/upcoming/UpcomingDeliveryDetails.jsx` | `/user/delivery/upcoming/:id` | Upcoming delivery details | NO | NO | NO |
| Past Delivery Details | `src/roles/user/pages/delivery/past/PastDeliveryDetails.jsx` | `/user/delivery/past/:id` | Past delivery details | NO | NO | NO |
| Profile Page | `src/roles/user/pages/Profile.jsx` | `/user/profile` | Profile settings, menu items | NO | NO | NO |
| Edit Profile Page | `src/roles/user/pages/profile/EditProfile.jsx` | `/user/profile/edit` | Edit profile form | NO | NO | NO |
| Personal Info Page | `src/roles/user/pages/profile/PersonalInfo.jsx` | `/user/profile/personal-info` | Personal info form | NO | NO | NO |
| Login Security Page | `src/roles/user/pages/profile/LoginSecurity.jsx` | `/user/profile/login-security` | Login security settings | NO | NO | NO |
| Delete Account Page | `src/roles/user/pages/profile/DeleteAccount.jsx` | `/user/profile/delete-account` | Delete account UI | NO | NO | NO |
| Account Deleted Page | `src/roles/user/pages/profile/AccountDeleted.jsx` | `/user/profile/account-deleted` | Account deleted confirmation | NO | NO | NO |
| Payment History | `src/roles/user/pages/PaymentHistory.jsx` | `/user/payments` | Payment history list | NO | NO | NO |
| Transaction Details | `src/roles/user/pages/payments/TransactionDetails.jsx` | `/user/payments/:transactionId` | Transaction details | NO | NO | NO |

---

## ACTIVE PAGES — DRIVER SIDE

| Page Name | File Path | Route Path | UI Description | Loading States | Error Handling | Dark Mode |
|-----------|-----------|------------|----------------|----------------|----------------|-----------|
| Driver Auth Entry | `src/roles/driver/pages/DriverAuthEntry.jsx` | `/driver/auth` | Driver auth screen | NO | NO | NO |
| Driver Register Personal | `src/roles/driver/pages/DriverRegisterPersonal.jsx` | `/driver/register/personal` | Personal info form | NO | NO | NO |
| Driver Register Vehicle | `src/roles/driver/pages/DriverRegisterVehicle.jsx` | `/driver/register/vehicle` | Vehicle info form | NO | NO | NO |
| Driver Register Documents | `src/roles/driver/pages/DriverRegisterDocuments.jsx` | `/driver/register/documents` | Document upload form | NO | NO | NO |
| Driver OTP Verification | `src/roles/driver/pages/DriverOTPVerification.jsx` | `/driver/otp` | Driver OTP input | NO | NO | NO |
| Driver Auth Processing | `src/roles/driver/pages/DriverAuthProcessing.jsx` | `/driver/auth-processing` | Auth processing screen | YES | NO | NO |
| Driver Dashboard Home | `src/roles/driver/pages/DriverDashboardHome.jsx` | `/driver/dashboard` | Driver main dashboard | NO | NO | NO |
| Driver Activity Page | `src/roles/driver/pages/DriverActivityPage.jsx` | `/driver/activity` | Activity list tabs | NO | NO | NO |
| Driver Activity Active Page | `src/roles/driver/pages/DriverActivityActivePage.jsx` | `/driver/activity/active` | Active jobs list | NO | NO | NO |
| Driver Activity Completed Page | `src/roles/driver/pages/DriverActivityCompletedPage.jsx` | `/driver/activity/completed` | Completed jobs list | NO | NO | NO |
| Driver Delivery Details Page | `src/roles/driver/pages/DriverDeliveryDetailsPage.jsx` | `/driver/activity/:id` | Job details | NO | NO | NO |
| Driver Earnings Page | `src/roles/driver/pages/DriverEarningsPage.jsx` | `/driver/earnings` | Earnings summary | NO | NO | NO |
| Driver Wallet Page | `src/roles/driver/pages/DriverWalletPage.jsx` | `/driver/wallet` | Wallet UI | NO | NO | NO |
| Driver Vehicle Management Page | `src/roles/driver/pages/DriverVehicleManagementPage.jsx` | `/driver/vehicle` | Vehicle management | NO | NO | NO |
| Driver Profile Page | `src/roles/driver/pages/DriverProfilePage.jsx` | `/driver/profile` | Driver profile | NO | NO | NO |

---

## ACTIVE PAGES — COMPANY SIDE

| Page Name | File Path | Route Path | UI Description | Loading States | Error Handling | Dark Mode |
|-----------|-----------|------------|----------------|----------------|----------------|-----------|
| Company Auth Entry | `src/roles/company/pages/CompanyAuthEntry.jsx` | `/company/auth` | Company auth screen | NO | NO | NO |
| Company Register Enterprise | `src/roles/company/pages/CompanyRegisterEnterprise.jsx` | `/company/register` | Company registration form | NO | NO | NO |
| Company OTP Verification | `src/roles/company/pages/CompanyOTPVerification.jsx` | `/company/otp` | Company OTP input | NO | NO | NO |
| Company Dashboard Home | `src/roles/company/pages/CompanyDashboardHome.jsx` | `/company`, `/company/dashboard` | Company main dashboard with stats | YES | NO | NO |
| Company Vehicles Page | `src/roles/company/pages/CompanyVehicles.jsx` | `/company/vehicles` | Vehicles list, view/edit/activate/deactivate | YES | NO | NO |
| Company Fleet Page | `src/roles/company/pages/CompanyFleet.jsx` | `/company/fleet` | Fleet list, view/edit/assign | YES | NO | NO |
| Company Drivers Page | `src/roles/company/pages/CompanyDrivers.jsx` | `/company/drivers` | Drivers list, view/edit | YES | NO | NO |
| Company Driver Details Page | `src/roles/company/pages/CompanyDriverDetails.jsx` | `/company/drivers/:id` | Driver details | YES | NO | NO |
| Company Pay Driver List | `src/roles/company/pages/CompanyPayDriverList.jsx` | `/company/pay-driver` | Driver list for payment | NO | NO | NO |
| Company Pay Driver Page | `src/roles/company/pages/CompanyPayDriver.jsx` | `/company/drivers/:id/pay` | Payment form with auto-filled driver data | YES | NO | NO |
| Company Tracking Page | `src/roles/company/pages/CompanyTracking.jsx` | `/company/tracking` | Map with driver markers, details sheet | YES (map loader) | YES (map error) | NO |
| Company Deliveries Page | `src/roles/company/pages/CompanyDeliveries.jsx` | `/company/deliveries` | Deliveries list | YES | NO | NO |
| Company Delivery Details Page | `src/roles/company/pages/CompanyDeliveryDetails.jsx` | `/company/deliveries/:id` | Delivery details | YES | NO | NO |
| Company Payments Page | `src/roles/company/pages/CompanyPayments.jsx` | `/company/payments` | Payments list, pay driver button | YES | NO | NO |
| Company Reports Page | `src/roles/company/pages/CompanyReports.jsx` | `/company/reports` | Reports with charts, trend analysis | YES | NO | NO |
| Company Settings Page | `src/roles/company/pages/CompanySettings.jsx` | `/company/settings` | Settings menu | NO | NO | NO |

---

## SHARED COMPONENTS

| Component Name | File Path | What it does |
|----------------|-----------|--------------|
| App Logo | `src/components/common/AppLogo.jsx` | Brand logo with different sizes and text options |
| Auth Back Button | `src/components/common/AuthBackButton.jsx` | Back button for auth screens |
| Button | `src/components/common/Button.jsx` | Reusable button component |
| Input | `src/components/common/Input.jsx` | Text input field with labels |
| Mobile Container | `src/components/common/MobileContainer.jsx` | Container for mobile-first layout |
| Surface Card | `src/components/ui/SurfaceCard.jsx` | Card component for content sections |
| Status Pill | `src/components/ui/StatusPill.jsx` | Status badge with color coding |
| Primary Button | `src/components/ui/PrimaryButton.jsx` | Primary CTA button |
| Ghost Button | `src/components/ui/GhostButton.jsx` | Secondary ghost button |
| Key Value Row | `src/components/ui/KeyValueRow.jsx` | Row to display key-value pairs |
| Page Scaffold | `src/components/ui/PageScaffold.jsx` | Page layout scaffold |
| App TextField | `src/components/ui/AppTextField.jsx` | Advanced text field component |
| Map Loader | `src/components/mapcomponent/MapLoader.jsx` | Google Maps loading state |
| Map Error | `src/components/mapcomponent/MapLoader.jsx` | Google Maps error state (same file as MapLoader) |
| Company KPICard | `src/roles/company/components/KPICard.jsx` | KPI card for company dashboard |
| Company Line Chart | `src/roles/company/components/LineChart.jsx` | Chart.js line chart component |
| Company Status Badge | `src/roles/company/components/StatusBadge.jsx` | Status badge for company pages |
| User WhereToOverlay | `src/roles/user/components/home/WhereToOverlay.jsx` | Bottom sheet for pickup/dropoff selection |
| User LocationAccessOverlay | `src/roles/user/components/home/LocationAccessOverlay.jsx` | Overlay for location permission prompt |
| User SearchSuggestionList | `src/roles/user/components/home/SearchSuggestionList.jsx` | List for place search suggestions |
| User RecentLocationCard | `src/roles/user/components/home/RecentLocationCard.jsx` | Card for recent saved locations |
| User DeliveryCard | `src/roles/user/components/delivery/DeliveryCard.jsx` | Delivery list card |
| User EmptyDeliveryState | `src/roles/user/components/delivery/EmptyDeliveryState.jsx` | Empty state for deliveries |
| User UpcomingDeliveryCard | `src/roles/user/components/delivery/UpcomingDeliveryCard.jsx` | Upcoming delivery card |
| User PastDeliveryCard | `src/roles/user/components/delivery/PastDeliveryCard.jsx` | Past delivery card |
| User TransactionCard | `src/roles/user/components/payments/TransactionCard.jsx` | Payment transaction card |
| User PaymentStatusBadge | `src/roles/user/components/payments/PaymentStatusBadge.jsx` | Payment status badge |
| User EmptyPaymentState | `src/roles/user/components/payments/EmptyPaymentState.jsx` | Empty state for payments |
| User ProfileHeader | `src/roles/user/components/profile/ProfileHeader.jsx` | Profile page header with avatar |
| User ProfileInput | `src/roles/user/components/profile/ProfileInput.jsx` | Input for profile edit page |
| User ProfileMenuItem | `src/roles/user/components/profile/ProfileMenuItem.jsx` | Menu item for profile settings |
| User DeleteAccountModal | `src/roles/user/components/profile/DeleteAccountModal.jsx` | Modal for delete account confirmation |
| Driver DriverJobSheet | `src/roles/driver/components/DriverJobSheet.jsx` | Bottom sheet for driver jobs |
| Driver DriverLocationOverlay | `src/roles/driver/components/DriverLocationOverlay.jsx` | Overlay for driver location |
| Layouts | `src/roles/user/layouts/UserAppLayout.jsx`, `src/roles/driver/layouts/DriverAppLayout.jsx`, `src/roles/company/layouts/CompanyLayout.jsx`, `src/dashboard/layouts/MainDashboardLayout.jsx` | Layouts for each role |
| Navigations | `src/roles/user/navigation/UserPrimaryNavigation.jsx`, `src/roles/driver/navigation/DriverPrimaryNavigation.jsx`, `src/roles/company/navigation/CompanyPrimaryNavigation.jsx` | Bottom/side navigation |

---

## WHAT IS MISSING (USER SIDE ONLY)

- **Post-payment flow (searching for driver sheet)**: No state for searching, driver found, or job complete in the bottom sheet
- **Driver found sheet state**: No UI for when a driver is assigned
- **Direction renderer on map**: Directions exist but are only between pickup/dropoff, no real-time driver location updates
- **Dark mode implementation**: No theme context, no local storage for theme preference, no dark/light mode toggle
- **Loading states missing**: Most user pages have no loading indicators (only splash, dashboard map, OTP success have loading)
- **Error states missing**: Most user pages have no error handling or error UI
- **Empty states missing**: Most list pages have no designed empty states
- **Location permission toggle**: No toggle in profile settings to re-enable location
- **WebSocket integration**: No WebSocket for real-time updates (driver location, job status)
- **Payment integration**: No real payment gateway (Paystack) integration
- **Rating modal**: No modal to rate driver after job complete
- **Dispute flow**: No UI to report a problem with delivery
- **Pull-to-refresh**: No pull-to-refresh on list pages
- **Toast notifications**: No consistent toast notification system

---

## PACKAGES CURRENTLY INSTALLED

```json
{
  "name": "expertdex-mvp",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "dependencies": {
    "@googlemaps/markerclusterer": "^2.6.2",
    "@hookform/resolvers": "^5.2.2",
    "@lottiefiles/dotlottie-react": "^0.19.4",
    "@react-google-maps/api": "^2.20.8",
    "@tailwindcss/vite": "^4.1.18",
    "@vis.gl/react-google-maps": "^1.7.1",
    "axios": "^1.13.2",
    "chart.js": "^4.5.1",
    "date-fns": "^4.1.0",
    "dotenv": "^17.4.2",
    "framer-motion": "^12.23.26",
    "lucide-react": "^0.562.0",
    "mapbox-gl": "^3.17.0",
    "react": "^19.2.0",
    "react-chartjs-2": "^5.3.1",
    "react-dom": "^19.2.0",
    "react-hook-form": "^7.69.0",
    "react-map-gl": "^8.1.0",
    "react-router-dom": "^7.11.0",
    "react-toastify": "^11.0.5",
    "socket.io-client": "^4.8.3",
    "zod": "^4.2.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.1",
    "@tailwindcss/aspect-ratio": "^0.4.2",
    "@tailwindcss/forms": "^0.5.11",
    "@tailwindcss/typography": "^0.5.19",
    "@types/react": "^19.2.5",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.2",
    "@vitejs/plugin-react-swc": "^4.2.2",
    "autoprefixer": "^10.4.23",
    "eslint": "^9.39.1",
    "eslint-plugin-react": "^7.37.5",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.4.24",
    "globals": "^16.5.0",
    "postcss": "^8.5.6",
    "tailwindcss": "^4.1.18",
    "vite": "^7.2.4"
  }
}
```
