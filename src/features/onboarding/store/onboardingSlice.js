import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import onboardingService from "../services/onboardingService";

const initialState = {
  step: 1, // 1: Role Selection, 2: Personal Details
  userType: null, // 'user', 'driver', or 'company'
  formData: {
    // Personal Info
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    bio: "",
    dob: "",
    gender: "",

    // Company/Driver specific
    companyName: "",
    vehicleType: "",

    // Preferences
    acceptTerms: false,
    profileImage: null,
  },
  errors: {},
  isLoading: false,
  isComplete: false,
};

// Async thunk for completing onboarding
export const completeOnboardingProcess = createAsyncThunk(
  "onboarding/complete",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await onboardingService.completeOnboarding(userData);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Onboarding failed"
      );
    }
  }
);

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState,
  reducers: {
    setUserType: (state, action) => {
      state.userType = action.payload;
    },

    nextStep: (state) => {
      if (state.step < 2) {
        state.step += 1;
      }
    },

    prevStep: (state) => {
      if (state.step > 1) {
        state.step -= 1;
      }
    },

    setStep: (state, action) => {
      state.step = action.payload;
    },

    updateFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },

    setFieldValue: (state, action) => {
      const { field, value } = action.payload;
      state.formData[field] = value;
    },

    setFieldError: (state, action) => {
      const { field, error } = action.payload;
      state.errors[field] = error;
    },

    clearFieldError: (state, action) => {
      delete state.errors[action.payload];
    },

    clearAllErrors: (state) => {
      state.errors = {};
    },

    setProfileImage: (state, action) => {
      state.formData.profileImage = action.payload;
    },

    resetOnboarding: (state) => {
      return initialState;
    },

    completeOnboarding: (state) => {
      state.isComplete = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // Complete Onboarding Process
      .addCase(completeOnboardingProcess.pending, (state) => {
        state.isLoading = true;
        state.errors = {};
      })
      .addCase(completeOnboardingProcess.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isComplete = true;
      })
      .addCase(completeOnboardingProcess.rejected, (state, action) => {
        state.isLoading = false;
        state.errors.submit = action.payload;
      });
  },
});

export const {
  setUserType,
  nextStep,
  prevStep,
  setStep,
  updateFormData,
  setFieldValue,
  setFieldError,
  clearFieldError,
  clearAllErrors,
  setProfileImage,
  resetOnboarding,
  completeOnboarding,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
