import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profile: {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+234 803 456 7890",
    location: "Lagos, Nigeria",
    avatarUrl: null,
    joinedDate: "Jan 15, 2024",
    totalEarnings: "$240.00",
    totalRides: "48",
    rating: "4.9",
  },
  isLoading: false,
  error: null,
};

const driverProfileSlice = createSlice({
  name: "driverProfile",
  initialState,
  reducers: {
    updateProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload };
      state.error = null;
    },
    setProfileLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setProfileError: (state, action) => {
      state.error = action.payload;
    },
    resetProfile: (state) => {
      state.profile = initialState.profile;
      state.error = null;
    },
  },
});

export const { updateProfile, setProfileLoading, setProfileError, resetProfile } = driverProfileSlice.actions;
export default driverProfileSlice.reducer;
