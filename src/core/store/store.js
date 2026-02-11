import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../features/auth/store/authSlice";
import bookingReducer from "../../features/booking/store/bookingSlice";
import providerReducer from "../../features/provider/store/providerSlice";
import userReducer from "../../features/user/store/userSlice";
import driverProfileReducer from "../../features/driver-dashboard/store/driverProfileSlice";
import { onboardingReducer } from "../../features/onboarding/store";
import uiReducer from "./uiSlice";
import companyReducer from "../../features/company/store/companySlice";
// import { paymentReducer } from "../../features/payment/store";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    booking: bookingReducer,
    provider: providerReducer,
    user: userReducer,
    driverProfile: driverProfileReducer,
    ui: uiReducer,
    onboarding: onboardingReducer,
    company: companyReducer,
    // payment: paymentReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: [
          "booking/setPickupLocation",
          "booking/setDropoffLocation",
        ],
        // Ignore these field paths in all actions
        ignoredActionPaths: [
          "payload.timestamp",
          "meta.arg",
          "payload.coordinates",
        ],
        // Ignore these paths in the state
        ignoredPaths: [
          "booking.pickupLocation",
          "booking.dropoffLocation",
          "booking.pickupLocation.coordinates",
          "booking.dropoffLocation.coordinates",
        ],
      },
    }),
  devTools: process.env.NODE_ENV !== "production",
});

export default store;
