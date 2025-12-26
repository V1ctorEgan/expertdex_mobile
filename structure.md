expertdex/
├── public/
│ ├── index.html
│ ├── favicon.ico
│ └── assets/
│ ├── images/
│ └── icons/
│
├── src/
│ ├── app/
│ │ ├── App.jsx
│ │ ├── App.css
│ │ └── routes.jsx
│ │
│ ├── features/
│ │ ├── auth/
│ │ │ ├── components/
│ │ │ │ ├── LoginForm.jsx
│ │ │ │ ├── RegisterForm.jsx
│ │ │ │ └── PasswordReset.jsx
│ │ │ ├── hooks/
│ │ │ │ └── useAuth.js
│ │ │ ├── services/
│ │ │ │ └── authService.js
│ │ │ └── store/
│ │ │ └── authSlice.js
│ │ │
│ │ ├── booking/
│ │ │ ├── components/
│ │ │ │ ├── LocationPicker.jsx
│ │ │ │ ├── VehicleSelector.jsx
│ │ │ │ ├── PriceEstimate.jsx
│ │ │ │ ├── BookingSummary.jsx
│ │ │ │ └── BookingConfirmation.jsx
│ │ │ ├── hooks/
│ │ │ │ ├── useBooking.js
│ │ │ │ └── usePriceCalculator.js
│ │ │ ├── services/
│ │ │ │ └── bookingService.js
│ │ │ ├── store/
│ │ │ │ └── bookingSlice.js
│ │ │ └── pages/
│ │ │ ├── NewBookingPage.jsx
│ │ │ └── BookingDetailsPage.jsx
│ │ │
│ │ ├── tracking/
│ │ │ ├── components/
│ │ │ │ ├── LiveMap.jsx
│ │ │ │ ├── TrackingStatus.jsx
│ │ │ │ └── DriverInfo.jsx
│ │ │ ├── hooks/
│ │ │ │ └── useTracking.js
│ │ │ ├── services/
│ │ │ │ └── trackingService.js
│ │ │ └── pages/
│ │ │ └── TrackingPage.jsx
│ │ │
│ │ ├── provider/
│ │ │ ├── components/
│ │ │ │ ├── VehicleRegistration.jsx
│ │ │ │ ├── JobRequests.jsx
│ │ │ │ ├── JobCard.jsx
│ │ │ │ ├── TripManagement.jsx
│ │ │ │ └── EarningsOverview.jsx
│ │ │ ├── hooks/
│ │ │ │ ├── useProviderJobs.js
│ │ │ │ └── useEarnings.js
│ │ │ ├── services/
│ │ │ │ └── providerService.js
│ │ │ ├── store/
│ │ │ │ └── providerSlice.js
│ │ │ └── pages/
│ │ │ ├── ProviderDashboard.jsx
│ │ │ ├── VehicleManagementPage.jsx
│ │ │ └── EarningsPage.jsx
│ │ │
│ │ ├── user/
│ │ │ ├── components/
│ │ │ │ ├── Profile.jsx
│ │ │ │ ├── BookingHistory.jsx
│ │ │ │ └── PaymentMethods.jsx
│ │ │ ├── hooks/
│ │ │ │ └── useProfile.js
│ │ │ ├── services/
│ │ │ │ └── userService.js
│ │ │ ├── store/
│ │ │ │ └── userSlice.js
│ │ │ └── pages/
│ │ │ ├── UserDashboard.jsx
│ │ │ └── ProfilePage.jsx
│ │ │
│ │ └── payments/
│ │ ├── components/
│ │ │ ├── PaymentForm.jsx
│ │ │ └── PaymentStatus.jsx
│ │ ├── hooks/
│ │ │ └── usePayment.js
│ │ └── services/
│ │ └── paymentService.js
│ │
│ ├── shared/
│ │ ├── components/
│ │ │ ├── ui/
│ │ │ │ ├── Button.jsx
│ │ │ │ ├── Input.jsx
│ │ │ │ ├── Select.jsx
│ │ │ │ ├── Modal.jsx
│ │ │ │ ├── Card.jsx
│ │ │ │ ├── Loader.jsx
│ │ │ │ └── Alert.jsx
│ │ │ ├── layout/
│ │ │ │ ├── Header.jsx
│ │ │ │ ├── Footer.jsx
│ │ │ │ ├── Sidebar.jsx
│ │ │ │ └── Layout.jsx
│ │ │ └── common/
│ │ │ ├── Map.jsx
│ │ │ ├── SearchBar.jsx
│ │ │ └── NotificationBadge.jsx
│ │ │
│ │ ├── hooks/
│ │ │ ├── useLocalStorage.js
│ │ │ ├── useDebounce.js
│ │ │ ├── useGeolocation.js
│ │ │ └── useMediaQuery.js
│ │ │
│ │ └── utils/
│ │ ├── validators.js
│ │ ├── formatters.js
│ │ ├── constants.js
│ │ └── helpers.js
│ │
│ ├── core/
│ │ ├── api/
│ │ │ ├── axiosConfig.js
│ │ │ ├── apiClient.js
│ │ │ └── endpoints.js
│ │ │
│ │ ├── store/
│ │ │ ├── store.js
│ │ │ └── rootReducer.js
│ │ │
│ │ ├── router/
│ │ │ ├── AppRouter.jsx
│ │ │ ├── PrivateRoute.jsx
│ │ │ └── PublicRoute.jsx
│ │ │
│ │ └── config/
│ │ ├── environment.js
│ │ └── appConfig.js
│ │
│ ├── assets/
│ │ ├── styles/
│ │ │ ├── globals.css
│ │ │ ├── variables.css
│ │ │ └── themes/
│ │ ├── images/
│ │ └── icons/
│ │
│ └── index.jsx
│
├── .env.example
├── .env.development
├── .env.production
├── .gitignore
├── package.json
├── README.md
└── vite.config.js (or webpack.config.js)
